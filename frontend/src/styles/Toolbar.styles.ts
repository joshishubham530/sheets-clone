import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: auto;
  flex-shrink: 0;
  padding: 4px 8px;
  background-color: white;
  border-bottom: 1px solid #dadce0;
`;

export const Button = styled.button<{ isActive?: boolean }>`
  background: ${props => props.isActive ? '#e8f0fe' : 'transparent'};
  border: 1px solid transparent;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
  color: ${props => props.isActive ? '#1a73e8' : '#5f6368'};
  font-weight: bold;
  font-size: 13px;
  transition: all 0.2s;

  &:hover {
    background-color: #f1f3f4;
    border-color: #dadce0;
  }

  &:active {
    background-color: #e8f0fe;
  }
`;

export const Separator = styled.div`
  width: 1px;
  height: 20px;
  background-color: #dadce0;
  margin: 0 4px;
`;

export const DropdownContainer = styled.div`
  position: relative;
`;

export const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background-color: white;
  border: 1px solid #dadce0;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  min-width: 150px;
  margin-top: 4px;
`;

export const MenuItem = styled.button`
  display: block;
  width: 100%;
  padding: 8px 12px;
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-size: 13px;
  color: #202124;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f1f3f4;
  }

  &:first-child {
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
  }

  &:last-child {
    border-bottom-left-radius: 4px;
    border-bottom-right-radius: 4px;
  }
`;
