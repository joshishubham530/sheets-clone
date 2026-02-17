import styled from 'styled-components';

export const Container = styled.div`
    display: inline-block;
    position: relative;
`;

export const HeaderRow = styled.div`
    display: flex;
`;

export const HeaderCell = styled.div`
    width: 100px;
    height: 24px;
    background: #f8f9fa;
    border: 1px solid #dadce0;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 11px;
    color: #5f6368;
    font-weight: bold;
    flex-shrink: 0;
`;

export const Row = styled.div`
    display: flex;
`;

export const RowHeader = styled.div`
    width: 40px;
    height: 24px;
    background: #f8f9fa;
    border: 1px solid #dadce0;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 11px;
    color: #5f6368;
    flex-shrink: 0;
`;

export const CellContainer = styled.div`
    width: 100px;
    height: 24px;
    flex-shrink: 0;
`;
