import React from 'react';
import Cell from './Cell';
import { indexToChar } from '@/utils/sheetUtils';
import { Container, HeaderRow, HeaderCell, Row, RowHeader, CellContainer } from '@/styles/Grid.styles';
import type { GridProps } from '@/types/component.types';

const Grid: React.FC<GridProps> = ({ sheet, data, selectedCell, onSelect, onChange, onContextMenu }) => {
    
    const getCellValue = (row: number, col: number): string => {
        const key = `${row}-${col}`;
        const cell = data[key];
        return cell?.value || '';
    };

    const rows = Array.from({ length: sheet.rows });
    const cols = Array.from({ length: sheet.cols });

    return (
        <Container>
            <HeaderRow>
                <RowHeader />
                {cols.map((_, i) => (
                    <HeaderCell key={i}>{indexToChar(i)}</HeaderCell>
                ))}
            </HeaderRow>
            {rows.map((_, r) => (
                <Row key={r}>
                    <RowHeader>{r + 1}</RowHeader>
                    {cols.map((_, c) => {
                        const cellKey = `${r}-${c}`;
                        return (
                        <CellContainer key={cellKey} onContextMenu={(e) => onContextMenu(e, r, c)}>
                            <Cell
                                row={r}
                                col={c}
                                cellData={data[cellKey]}
                                isSelected={selectedCell?.row === r && selectedCell?.col === c}
                                onSelect={(row, col) => onSelect({ row, col })}
                                onChange={onChange}
                                evaluatedValue={getCellValue(r, c)}
                            />
                        </CellContainer>
                        );
                    })}
                </Row>
            ))}
        </Container>
    );
};

export default Grid;
