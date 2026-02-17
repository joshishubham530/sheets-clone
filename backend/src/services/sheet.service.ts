import Sheet, { ISheetDocument } from "@/models/sheet.model";
import User from "@/models/user.model";
import { Types } from "mongoose";

class SheetService {
    public async createSheet(userId: string, title: string, rows: number = 20, cols: number = 10): Promise<ISheetDocument> {
        const newSheet = await Sheet.create({
            title,
            owner: userId,
            rows,
            cols,
            data: {}
        });
        return newSheet;
    }

    public async getSheets(userId: string): Promise<ISheetDocument[]> {
        return Sheet.find({
            $or: [
                { owner: userId },
                { "collaborators.user": userId }
            ]
        }).populate("owner", "name email");
    }

    public async getSheetById(id: string, userId: string): Promise<ISheetDocument | null> {
        const sheet = await Sheet.findById(id).populate("owner", "name email");
        if (!sheet) return null;

        const ownerId = typeof sheet.owner === 'object' && sheet.owner !== null
            ? (sheet.owner as any)._id?.toString()
            : (sheet.owner as any)?.toString();
        const isOwner = ownerId === userId;
        const isCollaborator = sheet.collaborators.some(c => c.user.toString() === userId);

        if (!isOwner && !isCollaborator) {
            throw new Error("Access denied");
        }

        return sheet;
    }

    public async updateSheet(id: string, userId: string, updates: Partial<ISheetDocument>): Promise<ISheetDocument | null> {
        const sheet = await Sheet.findById(id);
        if (!sheet) return null;

        // Check permissions - simplistic for now
        const isOwner = sheet.owner.toString() === userId;
        const isEditor = sheet.collaborators.some(c => c.user.toString() === userId && c.permission === 'edit');

        if (!isOwner && !isEditor) {
            throw new Error("Access denied");
        }

        // Attempt to update
        const updatedSheet = await Sheet.findByIdAndUpdate(id, updates, { new: true });
        return updatedSheet;
    }

    public async deleteSheet(id: string, userId: string): Promise<boolean> {
        const sheet = await Sheet.findById(id);
        if (!sheet) return false;

        if (sheet.owner.toString() !== userId) {
            throw new Error("Only owner can delete the sheet");
        }

        await Sheet.deleteOne({ _id: id });
        return true;
    }

    public async shareSheet(id: string, userId: string, email: string, permission: 'view' | 'edit'): Promise<boolean> {
        const sheet = await Sheet.findById(id);
        if (!sheet) throw new Error("Sheet not found");

        if (sheet.owner.toString() !== userId) {
            throw new Error("Only owner can share");
        }

        const userToShare = await User.findOne({ email });
        if (!userToShare) {
            throw new Error("User not found");
        }

        const existingCollab = sheet.collaborators.find(c => c.user.toString() === userToShare._id.toString());
        if (existingCollab) {
            existingCollab.permission = permission;
        } else {
            sheet.collaborators.push({ user: userToShare._id as Types.ObjectId, permission });
        }

        await sheet.save();
        return true;
    }

    public async addRows(id: string, userId: string, count: number): Promise<ISheetDocument | null> {
        const sheet = await Sheet.findById(id);
        if (!sheet) return null;

        // Check permissions
        const isOwner = sheet.owner.toString() === userId;
        const isEditor = sheet.collaborators.some(c => c.user.toString() === userId && c.permission === 'edit');

        if (!isOwner && !isEditor) {
            throw new Error("Access denied");
        }

        // Increase row count
        sheet.rows = (sheet.rows || 0) + count;
        await sheet.save();
        return sheet;
    }

    public async addColumns(id: string, userId: string, count: number): Promise<ISheetDocument | null> {
        const sheet = await Sheet.findById(id);
        if (!sheet) return null;

        // Check permissions
        const isOwner = sheet.owner.toString() === userId;
        const isEditor = sheet.collaborators.some(c => c.user.toString() === userId && c.permission === 'edit');

        if (!isOwner && !isEditor) {
            throw new Error("Access denied");
        }

        // Increase column count
        sheet.cols = (sheet.cols || 0) + count;
        await sheet.save();
        return sheet;
    }

    public async saveSheetData(id: string, userId: string, data: Record<string, any>): Promise<ISheetDocument | null> {
        const sheet = await Sheet.findById(id);
        if (!sheet) return null;

        // Check permissions
        const isOwner = sheet.owner.toString() === userId;
        const isEditor = sheet.collaborators.some(c => c.user.toString() === userId && c.permission === 'edit');

        if (!isOwner && !isEditor) {
            throw new Error("Access denied");
        }

        sheet.data = data;
        sheet.markModified('data');
        await sheet.save();
        return sheet;
    }

    public async getSheetsByCollaborator(userId: string): Promise<ISheetDocument[]> {
        return Sheet.find({
            "collaborators.user": userId
        }).populate("owner", "name email").sort({ updatedAt: -1 });
    }
}

export default new SheetService();
