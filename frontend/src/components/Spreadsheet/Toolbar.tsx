import React, { useState } from 'react';
import { Container, Button, Separator, DropdownContainer, DropdownMenu, MenuItem } from '@/styles/Toolbar.styles';
import type { ToolbarProps } from '@/types/component.types';

const formatButtons = [
  { key: 'bold', label: <strong>B</strong>, title: 'Bold' },
  { key: 'italic', label: <em>I</em>, title: 'Italic' },
  { key: 'underline', label: <u>U</u>, title: 'Underline' },
];

const Toolbar: React.FC<ToolbarProps> = ({ onFormat, onAddRows, onAddColumns, activeFormats }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => setOpenDropdown(prev => prev === name ? null : name);

  const handleAdd = (fn?: (count: number) => void, count: number = 0) => {
    fn?.(count);
    setOpenDropdown(null);
  };

  const dropdowns = [
    { key: 'rows', label: '➕ Rows', handler: onAddRows, options: [5, 10, 20] },
    { key: 'columns', label: '➕ Columns', handler: onAddColumns, options: [5, 10, 15] },
  ];

  return (
    <Container>
      {formatButtons.map(({ key, label, title }) => (
        <Button key={key} onClick={() => onFormat(key)} isActive={activeFormats?.[key]} title={title}>
          {label}
        </Button>
      ))}

      <Separator />

      {dropdowns.map(({ key, label, handler, options }) => (
        <DropdownContainer key={key}>
          <Button onClick={() => toggleDropdown(key)} title={`Add ${key}`}>{label}</Button>
          {openDropdown === key && (
            <DropdownMenu>
              {options.map(n => (
                <MenuItem key={n} onClick={() => handleAdd(handler, n)}>+ {n} {key}</MenuItem>
              ))}
            </DropdownMenu>
          )}
        </DropdownContainer>
      ))}
    </Container>
  );
};

export default Toolbar;
