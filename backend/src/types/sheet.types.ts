import mongoose, { Document } from "mongoose";

export interface ICell {
    value: string;
    formula?: string;
    style?: Record<string, any>;
    dependencies?: string[];
}

export interface ISheetDocument extends Document {
    title: string;
    owner: mongoose.Types.ObjectId;
    collaborators: { user: mongoose.Types.ObjectId; permission: 'view' | 'edit' }[];
    rows: number;
    cols: number;
    data: Record<string, ICell>;
    createdAt: Date;
    updatedAt: Date;
}

export interface CellUpdateData {
    sheetId: string;
    row: number;
    col: number;
    value?: string;
    style?: Record<string, any>;
    userId?: string;
}

export interface CursorMoveData {
    sheetId: string;
    row: number;
    col: number;
    userId: string;
    userName: string;
}
