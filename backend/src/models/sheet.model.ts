import mongoose, { Schema } from "mongoose";
import { ICell, ISheetDocument } from "@/types/sheet.types";

export { ICell, ISheetDocument };

const sheetSchema = new Schema<ISheetDocument>(
    {
        title: { type: String, required: true, default: "Untitled Spreadsheet" },
        owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
        collaborators: [
            {
                user: { type: Schema.Types.ObjectId, ref: "User" },
                permission: { type: String, enum: ['view', 'edit'], default: 'view' }
            }
        ],
        rows: { type: Number, default: 20 },
        cols: { type: Number, default: 10 },
        data: { type: Object, default: {} }
    },
    { timestamps: true }
);

export default mongoose.model<ISheetDocument>("Sheet", sheetSchema);
