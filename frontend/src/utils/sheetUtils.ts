export const indexToChar = (index: number): string => {
    let char = '';
    while (index >= 0) {
        char = String.fromCharCode((index % 26) + 65) + char;
        index = Math.floor(index / 26) - 1;
    }
    return char;
};

export const charToIndex = (char: string): number => {
    let index = 0;
    for (let i = 0; i < char.length; i++) {
        index = index * 26 + char.charCodeAt(i) - 64;
    }
    return index - 1;
};

// Simple formula parser
// Supports SUM, AVERAGE, and basic arithmetic (+ - * /) with cell references (e.g. A1)
export const evaluateFormula = (formula: string, data: Record<string, { value: string }>): string => {
    if (!formula.startsWith('=')) return formula;

    const expression = formula.substring(1).toUpperCase();

    // Replace cell references with values
    // Regex to match cell IDs like A1, Z99
    const parsedExpression = expression.replace(/[A-Z]+[0-9]+/g, (match) => {
        const colStr = match.match(/[A-Z]+/)?.[0] || '';
        const rowStr = match.match(/[0-9]+/)?.[0] || '';
        const col = charToIndex(colStr);
        const row = parseInt(rowStr) - 1; // 0-indexed

        const cellKey = `${row}-${col}`;
        const cell = data[cellKey];
        const value = cell?.value || '0';
        return isNaN(Number(value)) ? `"${value}"` : value;
    });

    try {
        // Evaluate the expression
        // eslint-disable-next-line no-new-func
        return new Function(`return ${parsedExpression}`)().toString();
    } catch (error) {
        return '#ERROR';
    }
};
