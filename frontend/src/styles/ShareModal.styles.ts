import styled from 'styled-components';

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
`;

export const Backdrop = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(4px);
`;

export const ModalCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 25px 50px rgba(0,0,0,0.25);
  width: 100%;
  max-width: 480px;
  position: relative;
  margin: 0 16px;
  overflow: hidden;
`;

export const ModalHeader = styled.div`
  padding: 16px 24px;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fafafa;
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #1f2937;
`;

export const IconBadge = styled.div`
  padding: 8px;
  background: #dbeafe;
  border-radius: 50%;
  color: #2563eb;
  display: flex;
`;

export const CloseBtn = styled.button`
  color: #9ca3af;
  border: none;
  background: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  display: flex;
  &:hover { background: #f3f4f6; color: #4b5563; }
`;

export const ModalBody = styled.div`
  padding: 24px;
`;

export const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 8px;
`;

export const InputRow = styled.div`
  display: flex;
  gap: 8px;
`;

export const InputWrapper = styled.div`
  position: relative;
  flex: 1;
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: 8px 12px 8px 36px;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  &:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }
`;

export const SearchIcon = styled.div`
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
  display: flex;
`;

export const PermSelect = styled.select`
  border: 1px solid #e5e7eb;
  background: #f9fafb;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 14px;
  cursor: pointer;
  outline: none;
  &:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }
`;

export const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 4px;
  background: white;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
  z-index: 10;
  max-height: 200px;
  overflow-y: auto;
  padding: 4px 0;
`;

export const DropdownItem = styled.div`
  padding: 8px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: background 0.15s;
  &:hover { background: #eff6ff; }
`;

export const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #dbeafe;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  flex-shrink: 0;
`;

export const SelectedChipsArea = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
`;

export const Chip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  border-radius: 20px;
  padding: 4px 10px;
  font-size: 13px;
  font-weight: 500;
`;

export const ChipRemove = styled.button`
  border: none;
  background: none;
  cursor: pointer;
  color: #93c5fd;
  padding: 0;
  display: flex;
  &:hover { color: #1d4ed8; }
`;

export const Divider = styled.div`
  position: relative;
  margin: 20px 0;
  text-align: center;
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e5e7eb;
  }
  span {
    position: relative;
    padding: 0 8px;
    background: white;
    color: #9ca3af;
    font-size: 13px;
  }
`;

export const LinkRow = styled.div`
  display: flex;
  gap: 8px;
`;

export const LinkDisplay = styled.div`
  flex: 1;
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 13px;
  color: #6b7280;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const CopyLinkBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  color: #374151;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  &:hover { background: #f9fafb; }
`;

export const MsgBox = styled.div<{ $type: 'success' | 'error' }>`
  margin-bottom: 16px;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${p => p.$type === 'success' ? '#f0fdf4' : '#fef2f2'};
  color: ${p => p.$type === 'success' ? '#15803d' : '#b91c1c'};
  border: 1px solid ${p => p.$type === 'success' ? '#bbf7d0' : '#fecaca'};
`;

export const ModalFooter = styled.div`
  padding: 16px 24px;
  background: #fafafa;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  border-top: 1px solid #f0f0f0;
`;

export const CancelBtn = styled.button`
  padding: 8px 16px;
  color: #374151;
  font-weight: 500;
  border: none;
  background: none;
  cursor: pointer;
  &:hover { color: #111827; }
`;

export const ShareBtn = styled.button<{ disabled?: boolean }>`
  padding: 8px 24px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  opacity: ${p => p.disabled ? 0.5 : 1};
  pointer-events: ${p => p.disabled ? 'none' : 'auto'};
  &:hover { background: #1d4ed8; }
`;

export const Spinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  @keyframes spin { to { transform: rotate(360deg); } }
`;
