import React from 'react';
import type { ISheet, ICell } from '@/types/sheet';

export interface ShareModalProps {
    sheetId: string;
    onClose: () => void;
}

export interface User {
    _id: string;
    name: string;
    email: string;
}

export interface CreateSheetModalProps {
    onClose: () => void;
    onCreate: (title: string, rows: number, cols: number) => void;
    isLoading: boolean;
}

export interface FormulaBarProps {
    selectedCell: { row: number; col: number } | null;
    cellValue?: string;
    cellFormula?: string;
    onChange: (value: string) => void;
}

export interface RenameSheetModalProps {
    currentTitle: string;
    onClose: () => void;
    onRename: (newTitle: string) => void;
    isLoading: boolean;
}

export interface DeleteConfirmModalProps {
    sheetTitle: string;
    onConfirm: () => void;
    onCancel: () => void;
    isLoading?: boolean;
}

export interface SheetActionMenuProps {
    onRename: () => void;
    onDelete: () => void;
}

export interface ToolbarProps {
    onFormat: (format: string) => void;
    onAddRows?: (count: number) => void;
    onAddColumns?: (count: number) => void;
    activeFormats?: Record<string, boolean>;
}

export interface GridProps {
    sheet: ISheet;
    data: Record<string, ICell>;
    selectedCell: { row: number, col: number } | null;
    onSelect: (val: { row: number, col: number } | null) => void;
    onChange: (row: number, col: number, value: string) => void;
    onContextMenu: (e: React.MouseEvent, row: number, col: number) => void;
}

export interface CellProps {
    row: number;
    col: number;
    cellData?: ICell;
    isSelected: boolean;
    onSelect: (row: number, col: number) => void;
    onChange: (row: number, col: number, value: string) => void;
    evaluatedValue?: string;
}
