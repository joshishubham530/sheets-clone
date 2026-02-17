import { Response } from "express";
import SheetService from "@/services/sheet.service";
import User from "@/models/user.model";
import { AuthRequest } from "@/types/request.types";

class SheetController {
    // Create a new sheet
    public async createSheet(req: AuthRequest, res: Response): Promise<void> {
        try {
            const { title, rows, cols } = req.body;
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const newSheet = await SheetService.createSheet(userId, title, rows, cols);
            res.status(201).json(newSheet);
        } catch (error: any) {
            res.status(500).json({ message: error.message || "Server error" });
        }
    }

    public async getSheets(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const sheets = await SheetService.getSheets(userId);
            res.json(sheets);
        } catch (error: any) {
            res.status(500).json({ message: error.message || "Server error" });
        }
    }

    // Get a single sheet by ID
    public async getSheetById(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const userId = req.user?.userId;
            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const sheet = await SheetService.getSheetById(id, userId);
            if (!sheet) {
                res.status(404).json({ message: "Sheet not found" });
                return;
            }

            res.json(sheet);
        } catch (error: any) {
            if (error.message === "Access denied") {
                res.status(403).json({ message: error.message });
            } else {
                res.status(500).json({ message: error.message || "Server error" });
            }
        }
    }

    // Update sheet
    public async updateSheet(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const userId = req.user?.userId;
            const updates = req.body;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const updatedSheet = await SheetService.updateSheet(id, userId, updates);
            if (!updatedSheet) {
                res.status(404).json({ message: "Sheet not found" });
                return;
            }

            res.json(updatedSheet);
        } catch (error: any) {
            if (error.message === "Access denied") {
                res.status(403).json({ message: error.message });
            } else {
                res.status(500).json({ message: error.message || "Server error" });
            }
        }
    }

    // Delete sheet
    public async deleteSheet(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const success = await SheetService.deleteSheet(id, userId);
            if (!success) {
                res.status(404).json({ message: "Sheet not found" });
                return;
            }

            res.json({ message: "Sheet deleted successfully" });
        } catch (error: any) {
            if (error.message === "Only owner can delete the sheet") {
                res.status(403).json({ message: error.message });
            } else {
                res.status(500).json({ message: error.message || "Server error" });
            }
        }
    }

    // Share sheet
    public async shareSheet(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const { email, permission } = req.body;
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            await SheetService.shareSheet(id, userId, email, permission);
            res.json({ message: "Sheet shared successfully" });
        } catch (error: any) {
            if (error.message === "User not found") {
                res.status(404).json({ message: error.message });
            } else if (error.message === "Only owner can share") {
                res.status(403).json({ message: error.message });
            } else {
                res.status(500).json({ message: error.message || "Server error" });
            }
        }
    }

    // Get cell history
    public async getHistory(req: AuthRequest, res: Response): Promise<void> {
        try {
            const sheetId = req.params.id as string;
            const row = parseInt(req.params.row as string);
            const col = parseInt(req.params.col as string);
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const sheet = await SheetService.getSheetById(sheetId, userId);
            if (!sheet) {
                res.status(404).json({ message: "Sheet not found or access denied" });
                return;
            }

            const history = await import("../services/history.service").then(s => s.default.getCellHistory(sheetId, row, col));
            res.json(history);
        } catch (error: any) {
            res.status(500).json({ message: error.message || "Server error" });
        }
    }

    // Add rows to sheet
    public async addRows(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const { count = 10 } = req.body;
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const updatedSheet = await SheetService.addRows(id, userId, count);
            if (!updatedSheet) {
                res.status(404).json({ message: "Sheet not found" });
                return;
            }

            res.json(updatedSheet);
        } catch (error: any) {
            if (error.message === "Access denied") {
                res.status(403).json({ message: error.message });
            } else {
                res.status(500).json({ message: error.message || "Server error" });
            }
        }
    }

    public async addColumns(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const { count = 5 } = req.body;
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const updatedSheet = await SheetService.addColumns(id, userId, count);
            if (!updatedSheet) {
                res.status(404).json({ message: "Sheet not found" });
                return;
            }

            res.json(updatedSheet);
        } catch (error: any) {
            if (error.message === "Access denied") {
                res.status(403).json({ message: error.message });
            } else {
                res.status(500).json({ message: error.message || "Server error" });
            }
        }
    }

    // Get all users for sharing
    public async getAllUsers(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const users = await User.find({ _id: { $ne: userId } }, "name email _id");
            res.json(users);
        } catch (error: any) {
            res.status(500).json({ message: error.message || "Server error" });
        }
    }

    // Get sheets shared with the current user
    public async getSharedWithMe(req: AuthRequest, res: Response): Promise<void> {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const sheets = await SheetService.getSheetsByCollaborator(userId);
            res.json(sheets);
        } catch (error: any) {
            res.status(500).json({ message: error.message || "Server error" });
        }
    }

    // Save sheet data explicitly
    public async saveSheet(req: AuthRequest, res: Response): Promise<void> {
        try {
            const id = req.params.id as string;
            const { data } = req.body;
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ message: "Unauthorized" });
                return;
            }

            const savedSheet = await SheetService.saveSheetData(id, userId, data);
            if (!savedSheet) {
                res.status(404).json({ message: "Sheet not found" });
                return;
            }

            res.json({ message: "Sheet saved successfully", updatedAt: savedSheet.updatedAt });
        } catch (error: any) {
            if (error.message === "Access denied") {
                res.status(403).json({ message: error.message });
            } else {
                res.status(500).json({ message: error.message || "Server error" });
            }
        }
    }
}

export default new SheetController();
