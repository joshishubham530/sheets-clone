export const evaluateFormula = (formula: string, cells: Record<string, any>): string | number => {
    if (!formula.startsWith('=')) return formula;

    const cleanFormula = formula.substring(1).toUpperCase();

    try {
        // 1. Expand range functions (SUM, AVERAGE, COUNT, MIN, MAX)
        let expandedFormula = expandFunctionRanges(cleanFormula, cells);

        // 2. Replace single cell references (A1, B2) with values
        const parsedFormula = expandedFormula.replace(/([A-Z]+)([0-9]+)/g, (match, colStr, rowStr) => {
            const colIndex = colStrToNum(colStr);
            const rowIndex = parseInt(rowStr) - 1; // 0-indexed
            const cellId = `${rowIndex}-${colIndex}`;

            const cellValue = cells[cellId]?.value || 0;
            return isNaN(Number(cellValue)) ? `"${cellValue}"` : cellValue;
        });

        // 3. Evaluate using Function constructor
        // eslint-disable-next-line no-new-func
        const result = new Function(`return ${parsedFormula}`)();
        return result;

    } catch (error) {
        return "#ERROR";
    }
};

const expandFunctionRanges = (expression: string, cells: Record<string, any>): string => {
    // Match functions like SUM(A1:A5), AVERAGE(B2:B10), etc.
    const functionRegex = /(SUM|AVERAGE|COUNT|MIN|MAX)\(([A-Z]+[0-9]+):([A-Z]+[0-9]+)\)/g;
    
    return expression.replace(functionRegex, (match, func, start, end) => {
        const rangeValues = getRangeValues(start, end, cells);
        
        switch (func) {
            case 'SUM':
                return rangeValues.reduce((sum, val) => sum + val, 0).toString();
            case 'AVERAGE':
                const avg = rangeValues.length > 0 ? rangeValues.reduce((sum, val) => sum + val, 0) / rangeValues.length : 0;
                return avg.toString();
            case 'COUNT':
                return rangeValues.length.toString();
            case 'MIN':
                return rangeValues.length > 0 ? Math.min(...rangeValues).toString() : "0";
            case 'MAX':
                return rangeValues.length > 0 ? Math.max(...rangeValues).toString() : "0";
            default:
                return match;
        }
    });
};

const getRangeValues = (start: string, end: string, cells: Record<string, any>): number[] => {
    const startCoord = { row: parseInt(start.match(/\d+/)![0]) - 1, col: colStrToNum(start.match(/[A-Z]+/)![0]) };
    const endCoord = { row: parseInt(end.match(/\d+/)![0]) - 1, col: colStrToNum(end.match(/[A-Z]+/)![0]) };
    
    const values: number[] = [];
    
    const minRow = Math.min(startCoord.row, endCoord.row);
    const maxRow = Math.max(startCoord.row, endCoord.row);
    const minCol = Math.min(startCoord.col, endCoord.col);
    const maxCol = Math.max(startCoord.col, endCoord.col);
    
    for (let r = minRow; r <= maxRow; r++) {
        for (let c = minCol; c <= maxCol; c++) {
            const cellId = `${r}-${c}`;
            const cellValue = cells[cellId]?.value || "0";
            const numVal = Number(cellValue);
            if (!isNaN(numVal)) {
                values.push(numVal);
            }
        }
    }
    
    return values;
};

// Helper: Convert "A" -> 0, "B" -> 1
export const colStrToNum = (colStr: string): number => {
    let num = 0;
    for (let i = 0; i < colStr.length; i++) {
        num = num * 26 + (colStr.charCodeAt(i) - 64);
    }
    return num - 1;
};

// Helper: Convert 0 -> "A", 1 -> "B"
export const numToColStr = (num: number): string => {
    let str = '';
    let n = num + 1;
    while (n > 0) {
        let remainder = (n - 1) % 26;
        str = String.fromCharCode(65 + remainder) + str;
        n = Math.floor((n - 1) / 26);
    }
    return str;
};
