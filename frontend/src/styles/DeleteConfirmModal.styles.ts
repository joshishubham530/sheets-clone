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
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
`;

export const ModalCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  width: 100%;
  max-width: 420px;
  position: relative;
  margin: 0 16px;
  overflow: hidden;
`;

export const ModalHeader = styled.div`
  padding: 20px 24px 0;
  display: flex;
  align-items: flex-start;
  gap: 16px;
`;

export const IconBadge = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #fef2f2;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const CloseBtn = styled.button`
  position: absolute;
  top: 16px;
  right: 16px;
  color: #9ca3af;
  border: none;
  background: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  display: flex;
  &:hover {
    background: #f3f4f6;
    color: #4b5563;
  }
`;

export const ModalBody = styled.div`
  padding: 0 24px 24px;
  margin-left: 60px;
`;

export const Title = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 8px 0;
`;

export const Description = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  line-height: 1.5;
`;

export const SheetName = styled.span`
  font-weight: 600;
  color: #374151;
`;

export const ModalFooter = styled.div`
  padding: 16px 24px;
  background: #f9fafb;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  border-top: 1px solid #f0f0f0;
`;

export const CancelBtn = styled.button`
  padding: 8px 20px;
  background: white;
  color: #374151;
  font-weight: 500;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  cursor: pointer;
  &:hover {
    background: #f9fafb;
  }
`;

export const DeleteBtn = styled.button<{ disabled?: boolean }>`
  padding: 8px 20px;
  background: #dc2626;
  color: white;
  font-weight: 500;
  font-size: 14px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: ${p => (p.disabled ? 0.6 : 1)};
  pointer-events: ${p => (p.disabled ? 'none' : 'auto')};
  &:hover {
    background: #b91c1c;
  }
`;

export const Spinner = styled.div`
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
