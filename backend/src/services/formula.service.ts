import { ICell } from "@/models/sheet.model";

class FormulaEngine {

    // Parse formula and return computed value
    public evaluate(formula: string, data: Record<string, ICell>): string | number {
        if (!formula.startsWith("=")) return formula;

        try {
            const expression = formula.substring(1).toUpperCase();

            // Handle range functions (SUM, AVERAGE, COUNT, MIN, MAX)
            const parsedWithFunctions = this.expandFunctionRanges(expression, data);

            const specificCellRegex = /[A-Z]+[0-9]+/g;

            // Replace cell references with their values
            const parsed = parsedWithFunctions.replace(specificCellRegex, (match) => {
                const { row, col } = this.cellIdToRowCol(match);
                const cellKey = `${row}-${col}`;
                const cell = data[cellKey];

                let val = cell?.value || "0";
                return isNaN(Number(val)) ? `"${val}"` : val;
            });

            // Safe Evaluate with strict mode
            const result = new Function(`"use strict"; return (${parsed})`)();
            return result;
        } catch (error) {
            return "#ERROR";
        }
    }

    // Expand function calls with ranges (e.g., SUM(A1:A5) -> A1+A2+A3+A4+A5)
    private expandFunctionRanges(expression: string, data: Record<string, ICell>): string {
        // Match functions like SUM(A1:A5), AVERAGE(B2:B10), etc.
        const functionRegex = /(SUM|AVERAGE|COUNT|MIN|MAX)\(([A-Z]+[0-9]+):([A-Z]+[0-9]+)\)/g;

        return expression.replace(functionRegex, (match, func, start, end) => {
            const cells = this.getRangeValues(start, end, data);

            switch (func) {
                case 'SUM':
                    return cells.reduce((sum, val) => sum + val, 0).toString();
                case 'AVERAGE':
                    const avg = cells.length > 0 ? cells.reduce((sum, val) => sum + val, 0) / cells.length : 0;
                    return avg.toString();
                case 'COUNT':
                    return cells.length.toString();
                case 'MIN':
                    return cells.length > 0 ? Math.min(...cells).toString() : "0";
                case 'MAX':
                    return cells.length > 0 ? Math.max(...cells).toString() : "0";
                default:
                    return match;
            }
        });
    }

    // Get all numeric values from a range (e.g., A1:A5)
    private getRangeValues(start: string, end: string, data: Record<string, ICell>): number[] {
        const startCoord = this.cellIdToRowCol(start);
        const endCoord = this.cellIdToRowCol(end);

        const values: number[] = [];

        // Handle both horizontal and vertical ranges
        const minRow = Math.min(startCoord.row, endCoord.row);
        const maxRow = Math.max(startCoord.row, endCoord.row);
        const minCol = Math.min(startCoord.col, endCoord.col);
        const maxCol = Math.max(startCoord.col, endCoord.col);

        for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
                const cellKey = `${r}-${c}`;
                const cell = data[cellKey];
                const val = cell?.value || "0";
                const numVal = Number(val);
                if (!isNaN(numVal)) {
                    values.push(numVal);
                }
            }
        }

        return values;
    }

    // Extract dependencies from the formula
    public extractDependencies(formula: string): string[] {
        if (!formula.startsWith("=")) return [];

        const expression = formula.substring(1).toUpperCase();
        const deps = new Set<string>();

        // Handle single cell references (A1, B2, etc.)
        const cellRegex = /[A-Z]+[0-9]+/g;
        let match;
        while ((match = cellRegex.exec(expression)) !== null) {
            const { row, col } = this.cellIdToRowCol(match[0]);
            deps.add(`${row}-${col}`);
        }

        // Handle range references (A1:A5)
        const rangeRegex = /([A-Z]+[0-9]+):([A-Z]+[0-9]+)/g;
        while ((match = rangeRegex.exec(expression)) !== null) {
            const start = this.cellIdToRowCol(match[1]);
            const end = this.cellIdToRowCol(match[2]);

            const minRow = Math.min(start.row, end.row);
            const maxRow = Math.max(start.row, end.row);
            const minCol = Math.min(start.col, end.col);
            const maxCol = Math.max(start.col, end.col);

            for (let r = minRow; r <= maxRow; r++) {
                for (let c = minCol; c <= maxCol; c++) {
                    deps.add(`${r}-${c}`);
                }
            }
        }

        return Array.from(deps);
    }

    public cellIdToRowCol(cellId: string): { row: number, col: number } {
        const match = cellId.match(/([A-Z]+)([0-9]+)/);
        if (!match) return { row: 0, col: 0 };

        const colStr = match[1];
        const rowStr = match[2];

        let col = 0;
        for (let i = 0; i < colStr.length; i++) {
            col = col * 26 + (colStr.charCodeAt(i) - 64);
        }

        return {
            row: parseInt(rowStr) - 1,
            col: col - 1
        };
    }

    // Convert row-col to cell ID (e.g., 0-0 -> A1)
    public rowColToCellId(row: number, col: number): string {
        let colStr = '';
        let c = col + 1;
        while (c > 0) {
            c--;
            colStr = String.fromCharCode(65 + (c % 26)) + colStr;
            c = Math.floor(c / 26);
        }
        return `${colStr}${row + 1}`;
    }
}

export default new FormulaEngine();
