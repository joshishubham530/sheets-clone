import React, { useState, useEffect, useRef } from 'react';
import { StyledInput } from '@/styles/Cell.styles';
import type { CellProps } from '@/types/component.types';

const Cell: React.FC<CellProps> = ({ row, col, cellData, isSelected, onSelect, onChange, evaluatedValue }) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(cellData?.formula || cellData?.value || '');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!editing) {
        setValue(cellData?.formula || cellData?.value || '');
    }
  }, [cellData, editing]);

  const handleDoubleClick = () => {
    setEditing(true);
  };

  const handleBlur = () => {
    setEditing(false);
    const original = cellData?.formula || cellData?.value || '';
    if (value !== original) {
      onChange(row, col, value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
        inputRef.current?.blur();
    }
  };

  const displayValue = editing ? value : (evaluatedValue !== undefined ? evaluatedValue : value);

  return (
    <StyledInput
      ref={inputRef}
      value={displayValue}
      onChange={(e) => setValue(e.target.value)}
      onFocus={() => onSelect(row, col)}
      onDoubleClick={handleDoubleClick}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      isSelected={isSelected}
      cellStyle={cellData?.style}
    />
  );
};

export default React.memo(Cell);
