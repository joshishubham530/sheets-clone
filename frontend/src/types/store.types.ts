import { Socket } from 'socket.io-client';
import type { ICell, ISheet } from '@/types/sheet';

export interface CursorData {
    row: number;
    col: number;
    userName: string;
    userId: string;
    color?: string;
}

export interface SheetState {
    sheet: ISheet | null;
    data: Record<string, ICell>;
    selectedCell: { row: number, col: number } | null;
    cursors: Record<string, CursorData>;
    socket: Socket | null;
    isLoading: boolean;
    error: string | null;

    // Actions
    setSheet: (sheet: ISheet) => void;
    setData: (data: Record<string, ICell>) => void;
    updateCell: (row: number, col: number, value: string) => void;
    updateCellStyle: (row: number, col: number, style: any) => void;
    setSelectedCell: (cell: { row: number, col: number } | null) => void;

    // Save Action
    saveSheet: () => Promise<boolean>;

    // Socket Actions
    initSocket: (sheetId: string, userId: string, userName: string) => void;
    disconnectSocket: () => void;
    emitCursorMove: (row: number, col: number) => void;

    // Remote updates
    handleServerUpdateCell: (data: { row: number, col: number, value?: string, formula?: string, style?: any, userId: string }) => void;
    handleServerCursorMove: (data: { userId: string, userName: string, row: number, col: number }) => void;
}
