import { useState, useEffect, useRef } from 'react';
import { Share2, X, User as UserIcon, Check, Copy, AlertCircle } from 'lucide-react';
import { useFetchUsers, useShareSheet } from '@/hooks/useSheets';
import {
  Overlay, Backdrop, ModalCard, ModalHeader, HeaderLeft, IconBadge, CloseBtn,
  ModalBody, Label, InputRow, InputWrapper, SearchInput, SearchIcon, PermSelect,
  Dropdown, DropdownItem, Avatar, SelectedChipsArea, Chip, ChipRemove,
  Divider, LinkRow, LinkDisplay, CopyLinkBtn, MsgBox,
  ModalFooter, CancelBtn, ShareBtn, Spinner
} from '@/styles/ShareModal.styles';
import type { ShareModalProps, User } from '@/types/component.types';

export default function ShareModal({ sheetId, onClose }: ShareModalProps) {
  const [searchText, setSearchText] = useState('');
  const [permission, setPermission] = useState('view');
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const { data: allUsers = [], isLoading: loading } = useFetchUsers();
  const shareSheetMutation = useShareSheet();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleShare = async () => {
    if (selectedUsers.length === 0) {
      setMessage({ type: 'error', text: 'Please select at least one user' });
      return;
    }

    try {
      setMessage(null);
      await Promise.all(
        selectedUsers.map(u =>
          shareSheetMutation.mutateAsync({ sheetId, email: u.email, permission })
        )
      );

      const names = selectedUsers.map(u => u.name).join(', ');
      setMessage({ type: 'success', text: `Sheet shared with ${names}!` });
      setSelectedUsers([]);
      setSearchText('');
      setTimeout(() => onClose(), 1500);
    } catch (error: any) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to share sheet' });
    }
  };

  const addUser = (user: User) => {
    if (!selectedUsers.find(u => u._id === user._id)) {
      setSelectedUsers(prev => [...prev, user]);
    }
    setSearchText('');
    setMessage(null);
  };

  const removeUser = (userId: string) => {
    setSelectedUsers(prev => prev.filter(u => u._id !== userId));
  };

  const filteredUsers = allUsers.filter((u: User) =>
    (u.email.toLowerCase().includes(searchText.toLowerCase()) ||
     u.name.toLowerCase().includes(searchText.toLowerCase())) &&
    searchText.length > 0 &&
    !selectedUsers.find(s => s._id === u._id)
  ).slice(0, 5);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setMessage({ type: 'success', text: 'Link copied to clipboard!' });
    setTimeout(() => setMessage(null), 2000);
  };

  return (
    <Overlay>
      <Backdrop />
      <ModalCard ref={modalRef}>
        <ModalHeader>
          <HeaderLeft>
            <IconBadge><Share2 size={18} /></IconBadge>
            <h3 style={{ fontSize: '18px', fontWeight: 600, margin: 0 }}>Share Sheet</h3>
          </HeaderLeft>
          <CloseBtn onClick={onClose}><X size={18} /></CloseBtn>
        </ModalHeader>

        <ModalBody>
          {message && (
            <MsgBox $type={message.type}>
              {message.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
              {message.text}
            </MsgBox>
          )}

          <div style={{ marginBottom: 24 }}>
            <Label>Add people</Label>
            <InputRow>
              <InputWrapper>
                <SearchIcon><UserIcon size={16} /></SearchIcon>
                <SearchInput
                  type="text"
                  value={searchText}
                  onChange={e => setSearchText(e.target.value)}
                  placeholder="Search by name or email"
                />
                {filteredUsers.length > 0 && (
                  <Dropdown>
                    {filteredUsers.map((user: User) => (
                      <DropdownItem key={user._id} onClick={() => addUser(user)}>
                        <Avatar>{user.name.charAt(0).toUpperCase()}</Avatar>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 500, color: '#111827' }}>{user.name}</div>
                          <div style={{ fontSize: 12, color: '#6b7280' }}>{user.email}</div>
                        </div>
                      </DropdownItem>
                    ))}
                  </Dropdown>
                )}
              </InputWrapper>
              <PermSelect value={permission} onChange={e => setPermission(e.target.value)}>
                <option value="view">Viewer</option>
                <option value="edit">Editor</option>
              </PermSelect>
            </InputRow>

            {selectedUsers.length > 0 && (
              <SelectedChipsArea>
                {selectedUsers.map(u => (
                  <Chip key={u._id}>
                    {u.name}
                    <ChipRemove onClick={() => removeUser(u._id)}>
                      <X size={14} />
                    </ChipRemove>
                  </Chip>
                ))}
              </SelectedChipsArea>
            )}
          </div>

          <Divider><span>or</span></Divider>

          <div>
            <Label>Get link</Label>
            <LinkRow>
              <LinkDisplay>{window.location.href}</LinkDisplay>
              <CopyLinkBtn onClick={copyLink}>
                <Copy size={16} /> Copy Link
              </CopyLinkBtn>
            </LinkRow>
          </div>
        </ModalBody>

        <ModalFooter>
          <CancelBtn onClick={onClose}>Cancel</CancelBtn>
          <ShareBtn onClick={handleShare} disabled={loading || shareSheetMutation.isPending || selectedUsers.length === 0}>
            {shareSheetMutation.isPending ? (
              <><Spinner /> Sharing...</>
            ) : (
              <><Share2 size={16} /> Share ({selectedUsers.length})</>
            )}
          </ShareBtn>
        </ModalFooter>
      </ModalCard>
    </Overlay>
  );
}
