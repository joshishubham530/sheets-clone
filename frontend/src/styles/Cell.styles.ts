import styled from 'styled-components';

export const StyledInput = styled.input<{ isSelected: boolean, cellStyle?: Record<string, any> }>`
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  padding: 0 4px;
  font-size: 13px;
  border-right: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
  background-color: ${props => props.isSelected ? '#e8f0fe' : 'white'};
  border: ${props => props.isSelected ? '2px solid #1a73e8 !important' : '1px solid #e0e0e0'};
  z-index: ${props => props.isSelected ? 2 : 1};
  position: relative;
  
  font-weight: ${props => props.cellStyle?.fontWeight || 'normal'};
  font-style: ${props => props.cellStyle?.fontStyle || 'normal'};
  text-decoration: ${props => props.cellStyle?.textDecoration || 'none'};
  color: ${props => props.cellStyle?.color || 'inherit'};
`;
