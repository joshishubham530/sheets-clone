import mongoose, { Document } from "mongoose";

export interface IHistoryDocument extends Document {
    sheetId: mongoose.Types.ObjectId;
    row: number;
    col: number;
    oldValue: string;
    value: string;
    userId: mongoose.Types.ObjectId;
    timestamp: Date;
}
