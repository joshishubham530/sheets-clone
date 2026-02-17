import React, { useState, useEffect } from 'react';
import { numToColStr } from '@/utils/formulas';
import { Container, CellRef, InputContainer, Label, Input, Separator } from '@/styles/FormulaBar.styles';
import type { FormulaBarProps } from '@/types/component.types';

const FormulaBar: React.FC<FormulaBarProps> = ({ selectedCell, cellValue, cellFormula, onChange }) => {
  const [input, setInput] = useState('');

  useEffect(() => {
    setInput(cellFormula || cellValue || '');
  }, [cellFormula, cellValue, selectedCell]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onChange(input);
      (e.target as HTMLInputElement).blur();
    } else if (e.key === 'Escape') {
      setInput(cellFormula || cellValue || '');
      (e.target as HTMLInputElement).blur();
    }
  };

  const handleBlur = () => {
    const original = cellFormula || cellValue || '';
    if (input !== original) {
      onChange(input);
    }
  };

  const getCellRefName = () => {
    if (!selectedCell) return '';
    const colLetter = numToColStr(selectedCell.col);
    const rowNumber = selectedCell.row + 1;
    return `${colLetter}${rowNumber}`;
  };

  return (
    <Container>
      <CellRef>{getCellRefName()}</CellRef>
      <Separator />
      <InputContainer>
        <Label>ƒx</Label>
        <Input
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
        />
      </InputContainer>
    </Container>
  );
};

export default FormulaBar;
