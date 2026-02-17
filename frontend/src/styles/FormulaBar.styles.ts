import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 6px 12px;
  background-color: white;
  border-bottom: 1px solid #e0e0e0;
  height: 32px;
  box-sizing: content-box;
`;

export const CellRef = styled.div`
  min-width: 40px;
  padding: 0 8px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 500;
  color: #5f6368;
  border-right: 1px solid #e0e0e0;
  margin-right: 4px;
`;

export const InputContainer = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  height: 24px;
`;

export const Label = styled.span`
  font-family: 'Times New Roman', serif;
  font-style: italic;
  font-weight: 700;
  font-size: 16px;
  color: #5f6368;
  margin-right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  cursor: default;
  &:hover {
      background-color: #f1f3f4;
      border-radius: 4px;
  }
`;

export const Input = styled.input`
  flex: 1;
  height: 100%;
  border: none;
  font-size: 13px;
  color: #202124;
  outline: none;
  padding: 0 4px;
  
  &::placeholder {
      color: #9aa0a6;
  }
`;

export const Separator = styled.div`
    width: 1px;
    height: 16px;
    background-color: #e0e0e0;
    margin: 0 4px;
`;
