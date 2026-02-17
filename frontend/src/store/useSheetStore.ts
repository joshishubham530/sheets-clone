import { create } from 'zustand';
import { io } from 'socket.io-client';
import type { ICell } from '@/types/sheet';
import type { SheetState } from '@/types/store.types';
import { produce } from 'immer';
import api, { SOCKET_URL } from '@/lib/api';
import { evaluateFormula } from '@/utils/formulas';

// Helper: extract cell references from a formula (e.g., "=B5+B6" -> ["4-1", "5-1"])
function extractDependencies(formula: string): string[] {
    if (!formula.startsWith('=')) return [];
    const expression = formula.substring(1).toUpperCase();
    const deps = new Set<string>();

    const cellRegex = /[A-Z]+[0-9]+/g;
    let match;
    while ((match = cellRegex.exec(expression)) !== null) {
        const colStr = match[0].match(/[A-Z]+/)![0];
        const rowStr = match[0].match(/[0-9]+/)![0];
        let col = 0;
        for (let i = 0; i < colStr.length; i++) {
            col = col * 26 + (colStr.charCodeAt(i) - 64);
        }
        col -= 1;
        const row = parseInt(rowStr) - 1;
        deps.add(`${row}-${col}`);
    }
    return Array.from(deps);
}

// Helper: recalculate all cells that depend on a given cell key
function recalculateDependents(data: Record<string, ICell>, changedKey: string, visited: Set<string> = new Set()): void {
    if (visited.has(changedKey)) return; // prevent circular
    visited.add(changedKey);

    for (const [key, cell] of Object.entries(data)) {
        if (!cell.formula) continue;
        const deps = extractDependencies(cell.formula);
        if (deps.includes(changedKey)) {
            const newValue = evaluateFormula(cell.formula, data);
            data[key] = { ...data[key], value: String(newValue) };
            // Recursively recalculate cells that depend on this one
            recalculateDependents(data, key, visited);
        }
    }
}

export const useSheetStore = create<SheetState>((set, get) => ({
    sheet: null,
    data: {},
    selectedCell: null,
    cursors: {},
    socket: null,
    isLoading: false,
    error: null,

    setSheet: (sheet) => set({ sheet, data: sheet.data || {} }),
    setData: (data) => set({ data }),

    updateCell: (row, col, value) => {
        const { socket, sheet, data } = get();
        if (!sheet) return;

        const key = `${row}-${col}`;
        const prevCell = data[key] || { value: '' };
        const userStore = JSON.parse(localStorage.getItem('auth-storage') || '{}');
        const userId = userStore?.state?.user?.id;

        const isFormula = value.startsWith('=');

        // Build the new cell data
        const newCell: ICell = { ...prevCell };
        if (isFormula) {
            newCell.formula = value;
            // Evaluate the formula locally for immediate feedback
            const computed = evaluateFormula(value, data);
            newCell.value = String(computed);
        } else {
            newCell.formula = undefined;
            newCell.value = value;
        }

        // Create a shallow copy of all data with the updated cell
        const newData = { ...data, [key]: newCell };

        // Recalculate any cells that depend on this cell
        recalculateDependents(newData, key);

        set({ data: newData });

        socket?.emit('client-update-cell', {
            sheetId: sheet._id,
            row,
            col,
            value,
            userId
        });
    },

    updateCellStyle: (row, col, style) => {
        const { socket, sheet, data } = get();
        if (!sheet) return;

        const key = `${row}-${col}`;
        const prevCell = data[key] || {};
        const prevStyle = prevCell.style || {};
        const newStyle = { ...prevStyle, ...style };

        // Optimistic update
        set(produce((state: SheetState) => {
            if (!state.data[key]) state.data[key] = { value: '' };
            state.data[key].style = newStyle;
        }));

        socket?.emit('client-update-cell', {
            sheetId: sheet._id,
            row,
            col,
            style: newStyle
        });
    },

    setSelectedCell: (cell) => {
        set({ selectedCell: cell });
        if (cell) {
            get().emitCursorMove(cell.row, cell.col);
        }
    },

    saveSheet: async () => {
        const { sheet, data } = get();
        if (!sheet) return false;

        try {
            await api.post(`/sheet/${sheet._id}/save`, { data });
            return true;
        } catch (err) {
            console.error('Failed to save sheet:', err);
            return false;
        }
    },

    initSocket: (sheetId, userId) => {
        const socket = io(SOCKET_URL);

        socket.on('connect', () => {
            console.log('Connected to socket server');
            socket.emit('join-sheet', sheetId);
        });

        socket.on('server-update-cell', (data) => {
            get().handleServerUpdateCell(data);
        });

        socket.on('server-cursor-move', (data) => {
            // Ignore own cursor
            if (data.userId === userId) return;
            get().handleServerCursorMove(data);
        });

        set({ socket });
    },

    disconnectSocket: () => {
        const { socket } = get();
        if (socket) {
            socket.disconnect();
            set({ socket: null });
        }
    },

    emitCursorMove: (row, col) => {
        const { socket, sheet } = get();
        const user = JSON.parse(localStorage.getItem('user-storage') || '{}').state?.user;

        if (socket && sheet && user) {
            socket.emit('client-cursor-move', {
                sheetId: sheet._id,
                row,
                col,
                userId: user.id,
                userName: user.name
            });
        }
    },

    handleServerUpdateCell: ({ row, col, value, formula, style }) => {
        const data = { ...get().data };
        const key = `${row}-${col}`;
        const cell = { ...(data[key] || { value: '' }) };

        if (value !== undefined) cell.value = value;
        if (formula !== undefined) cell.formula = formula;
        if (style !== undefined) cell.style = { ...(cell.style || {}), ...style };
        data[key] = cell;

        // Recalculate dependents of this cell (in case server pushed a value change)
        recalculateDependents(data, key);

        set({ data });
    },

    handleServerCursorMove: (data) => {
        set(produce((state: SheetState) => {
            state.cursors[data.userId] = data;
        }));
    }
}));
