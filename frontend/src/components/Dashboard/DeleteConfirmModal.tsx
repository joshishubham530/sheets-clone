import React from 'react';
import { AlertTriangle, X } from 'lucide-react';
import {
  Overlay, Backdrop, ModalCard, ModalHeader, IconBadge, CloseBtn,
  ModalBody, Title, Description, SheetName,
  ModalFooter, CancelBtn, DeleteBtn, Spinner
} from '@/styles/DeleteConfirmModal.styles';
import type { DeleteConfirmModalProps } from '@/types/component.types';

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  sheetTitle,
  onConfirm,
  onCancel,
  isLoading = false,
}) => {
  return (
    <Overlay>
      <Backdrop onClick={onCancel} />
      <ModalCard>
        <CloseBtn onClick={onCancel}>
          <X size={18} />
        </CloseBtn>
        <ModalHeader>
          <IconBadge>
            <AlertTriangle size={22} />
          </IconBadge>
          <div>
            <Title>Delete Spreadsheet</Title>
          </div>
        </ModalHeader>
        <ModalBody>
          <Description>
            Are you sure you want to delete <SheetName>"{sheetTitle}"</SheetName>?
            This action cannot be undone.
          </Description>
        </ModalBody>
        <ModalFooter>
          <CancelBtn onClick={onCancel}>Cancel</CancelBtn>
          <DeleteBtn onClick={onConfirm} disabled={isLoading}>
            {isLoading ? (
              <>
                <Spinner /> Deleting...
              </>
            ) : (
              'Delete'
            )}
          </DeleteBtn>
        </ModalFooter>
      </ModalCard>
    </Overlay>
  );
};

export default DeleteConfirmModal;
