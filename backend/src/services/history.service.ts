import History, { IHistoryDocument } from "@/models/history.model";

class HistoryService {
    public async addHistory(sheetId: string, row: number, col: number, value: string, userId: string, oldValue: string = ""): Promise<void> {
        await History.create({
            sheetId,
            row,
            col,
            oldValue,
            value,
            userId,
            timestamp: new Date()
        });
    }

    public async getCellHistory(sheetId: string, row: number, col: number): Promise<IHistoryDocument[]> {
        return History.find({ sheetId, row, col })
            .sort({ timestamp: -1 })
            .populate("userId", "name email");
    }
}

export default new HistoryService();
