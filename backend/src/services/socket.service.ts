import { Server, Socket } from "socket.io";
import { logger } from "@/shared/logger.shared";
import Sheet from "@/models/sheet.model";
import HistoryService from "@/services/history.service";
import FormulaEngine from "@/services/formula.service";
import { CellUpdateData, CursorMoveData } from "@/types/sheet.types";

export class SocketService {
    private io: Server;

    constructor(io: Server) {
        this.io = io;
    }

    public initialize() {
        this.io.on("connection", (socket: Socket) => {
            this.handleConnection(socket);
        });
    }

    private handleConnection(socket: Socket) {
        logger.info(`New client connected: ${socket.id}`);

        socket.on("join-sheet", (sheetId: string) => {
            this.handleJoinSheet(socket, sheetId);
        });

        socket.on("client-update-cell", (data: CellUpdateData) => {
            this.handleClientUpdateCell(socket, data);
        });

        socket.on("client-cursor-move", (data: CursorMoveData) => {
            this.handleClientCursorMove(socket, data);
        });

        socket.on("disconnect", () => {
            logger.info(`Client disconnected: ${socket.id}`);
        });
    }

    private handleJoinSheet(socket: Socket, sheetId: string) {
        socket.join(sheetId);
        logger.info(`Socket ${socket.id} joined sheet ${sheetId}`);
    }

    private async handleClientUpdateCell(socket: Socket, data: CellUpdateData) {
        try {
            const { sheetId, row, col, style, userId } = data;
            const inputVal = data.value;
            const cellKey = `${row}-${col}`;

            const sheet = await Sheet.findById(sheetId);
            if (!sheet) return;

            // Initialize data map if empty
            if (!sheet.data) sheet.data = {};

            // 1. Capture old value for history
            const oldCell = sheet.data[cellKey];
            const oldValue = oldCell?.value || "";

            // 2. Update the triggered cell
            const cell = sheet.data[cellKey] || { value: "" };

            if (inputVal !== undefined) {
                // Check if formula
                const isFormula = inputVal.startsWith("=");

                if (isFormula) {
                    cell.formula = inputVal;
                    // Evaluate formula using current data
                    const computed = FormulaEngine.evaluate(inputVal, sheet.data);
                    cell.value = computed.toString();
                    cell.dependencies = FormulaEngine.extractDependencies(inputVal);
                } else {
                    cell.formula = undefined;
                    cell.value = inputVal;
                    cell.dependencies = [];
                }
            }

            if (style !== undefined) {
                cell.style = style;
            }

            // Save the update to the map
            sheet.data[cellKey] = cell;

            // 3. Propagate updates to dependent cells
            const updatesToBroadcast: any[] = [{
                row, col, value: cell.value, formula: cell.formula, style: cell.style, userId
            }];

            if (inputVal !== undefined) {
                this.recalculateDependents(sheet, cellKey, updatesToBroadcast);
            }

            // 4. Persist to DB
            sheet.markModified('data');
            await sheet.save();

            // 5. Broadcast to all users in this sheet (including sender)
            updatesToBroadcast.forEach(update => {
                socket.to(sheetId).emit("server-update-cell", update);
                socket.emit("server-update-cell", update);
            });

            // 6. Save History with old value
            if (userId && inputVal !== undefined) {
                await HistoryService.addHistory(sheetId, row, col, inputVal, userId, oldValue);
            }

        } catch (error) {
            logger.error(`Error updating cell:`, error);
        }
    }

    private recalculateDependents(sheet: any, providerKey: string, updates: any[]) {
        // Find all cells that have providerKey in their dependencies
        // This is O(N) over all cells in the sheet. For 1000 cells, it's fine.
        const dependents: string[] = [];
        for (const [key, cell] of Object.entries(sheet.data)) {
            const c = cell as any;
            if (c.dependencies && c.dependencies.includes(providerKey)) {
                dependents.push(key);
            }
        }

        dependents.forEach(depKey => {
            const depCell = sheet.data[depKey];
            if (depCell && depCell.formula) {
                const oldVal = depCell.value;
                const computed = FormulaEngine.evaluate(depCell.formula, sheet.data);
                depCell.value = computed.toString();
                sheet.data[depKey] = depCell;

                if (oldVal !== depCell.value) {
                    const [r, c] = depKey.split('-').map(Number);
                    updates.push({
                        row: r,
                        col: c,
                        value: depCell.value,
                        formula: depCell.formula,
                        style: depCell.style
                        // userId is system/derived
                    });

                    // Recursively update dependents of this dependent
                    this.recalculateDependents(sheet, depKey, updates);
                }
            }
        });
    }

    private handleClientCursorMove(socket: Socket, data: CursorMoveData) {
        socket.to(data.sheetId).emit("server-cursor-move", data);
    }
}
