import mongoose, { Schema } from "mongoose";
import { IHistoryDocument } from "@/types/history.types";

export { IHistoryDocument };

const historySchema = new Schema<IHistoryDocument>(
    {
        sheetId: { type: Schema.Types.ObjectId, ref: "Sheet", required: true },
        row: { type: Number, required: true },
        col: { type: Number, required: true },
        oldValue: { type: String, default: "" },
        value: { type: String, required: true },
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        timestamp: { type: Date, default: Date.now }
    },
    { timestamps: true }
);

historySchema.index({ sheetId: 1, row: 1, col: 1, timestamp: -1 });

export default mongoose.model<IHistoryDocument>("History", historySchema);
