import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
`;

export const Header = styled.div`
    padding: 8px 16px;
    border-bottom: 1px solid #dadce0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: white;
    flex-shrink: 0;
`;

export const TitleInput = styled.input`
    font-size: 1.125rem;
    font-weight: 500;
    border: 1px solid transparent;
    padding: 2px 6px;
    border-radius: 4px;
    color: #202124;
    outline: none;

    &:hover {
        border-color: #dadce0;
    }

    &:focus {
        border-color: #1a73e8;
        border-width: 2px;
        padding: 1px 5px; 
    }
`;

export const ButtonGroup = styled.div`
    display: flex;
    gap: 12px;
`;

export const ActionButton = styled.button<{ $primary?: boolean }>`
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: ${props => props.$primary ? '#1a73e8' : 'white'};
    color: ${props => props.$primary ? 'white' : '#5f6368'};
    border: 1px solid ${props => props.$primary ? '#1a73e8' : 'transparent'};
    border-radius: 4px;
    cursor: pointer;
    font-weight: 500;
    font-size: 0.875rem;

    &:hover {
        background: ${props => props.$primary ? '#1557b0' : '#f1f3f4'};
    }
`;

export const GridContainer = styled.div`
  flex: 1;
  overflow: auto;
  position: relative;
`;

export const ContextMenu = styled.div`
  position: absolute;
  background: white;
  border: 1px solid #ccc;
  box-shadow: 2px 2px 5px rgba(0,0,0,0.2);
  padding: 0.5rem;
  z-index: 100;
  width: 250px;
  max-height: 300px;
  overflow-y: auto;
`;

export const HistoryItem = styled.div`
  border-bottom: 1px solid #eee;
  padding: 4px 0;
  font-size: 0.8rem;
  
  &:last-child {
      border-bottom: none;
  }
`;

export const HomeButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: #5f6368;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  flex-shrink: 0;

  &:hover {
    background: #f1f3f4;
    color: #202124;
  }
`;
