import React, { useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import type { ISheet } from '@/types/sheet';
import { useNavigate } from 'react-router-dom';
import { Plus, FileSpreadsheet, Users, Clock } from 'lucide-react';

import CreateSheetModal from '@/components/CreateSheetModal';
import SheetActionMenu from '@/components/Dashboard/SheetActionMenu';
import RenameSheetModal from '@/components/Dashboard/RenameSheetModal';
import DeleteConfirmModal from '@/components/Dashboard/DeleteConfirmModal';
import {
  useFetchSheets, useFetchSharedSheets,
  useCreateSheet, useRenameSheet, useDeleteSheet
} from '@/hooks/useSheets';
import {
  Page, TopBar, TopBarLeft, LogoImg, AppName, TopBarRight, UserChip, Avatar,
  LogoutButton, Hero, HeroTitle, HeroSub, CreateButton, Content,
  SectionHeader, SectionIcon, SectionTitle, SectionCount,
  Grid, SheetCard, CardThumbnail, GridLines, CardBody, CardTitle,
  CardMeta, CardFooter, OwnerBadge, EmptyState, EmptyIcon, EmptyText
} from '@/styles/Dashboard.styles';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const { data: sheets, isLoading } = useFetchSheets();
  const { data: sharedSheets } = useFetchSharedSheets();

  const createSheetMutation = useCreateSheet();
  const renameSheetMutation = useRenameSheet();
  const deleteSheetMutation = useDeleteSheet();

  const [renameModal, setRenameModal] = useState<{ isOpen: boolean; sheetId: string; currentTitle: string }>({
    isOpen: false, sheetId: '', currentTitle: ''
  });

  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; sheetId: string; sheetTitle: string }>({
    isOpen: false, sheetId: '', sheetTitle: ''
  });

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  const handleCreate = (title: string, rows: number, cols: number) => {
    createSheetMutation.mutate({ title, rows, cols }, {
      onSuccess: () => setShowCreateModal(false),
    });
  };

  const handleRename = (newTitle: string) => {
    if (renameModal.sheetId) {
      renameSheetMutation.mutate({ id: renameModal.sheetId, title: newTitle }, {
        onSuccess: () => setRenameModal({ ...renameModal, isOpen: false }),
      });
    }
  };

  const handleDelete = (id: string, title: string) => {
    setDeleteModal({ isOpen: true, sheetId: id, sheetTitle: title });
  };

  const confirmDelete = () => {
    deleteSheetMutation.mutate(deleteModal.sheetId, {
      onSettled: () => setDeleteModal({ isOpen: false, sheetId: '', sheetTitle: '' }),
    });
  };

  const openRenameModal = (sheet: ISheet) => {
    setRenameModal({ isOpen: true, sheetId: sheet._id, currentTitle: sheet.title });
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - d.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (isLoading || !user) return <Page style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ color: '#5f6368' }}>Loading your spreadsheets…</span></Page>;

  const getOwnerId = (owner: any): string => {
    if (typeof owner === 'string') return owner;
    return owner?._id?.toString() || owner?.id?.toString() || '';
  };

  const ownedSheets = sheets?.filter(s => getOwnerId(s.owner) === user.id) || [];
  const sharedWithMeSheets = sharedSheets || [];
  const userInitial = user.name?.charAt(0).toUpperCase() || '?';

  return (
    <Page>
      {/* ── Top Bar ───────────────────────────────────── */}
      <TopBar>
        <TopBarLeft>
          <LogoImg src="https://www.gstatic.com/images/branding/product/1x/sheets_2020q4_48dp.png" alt="Sheets" />
          <AppName>Sheets</AppName>
        </TopBarLeft>
        <TopBarRight>
          <UserChip>
            <Avatar>{userInitial}</Avatar>
            {user?.name}
          </UserChip>
          <LogoutButton onClick={handleLogout}>Log out</LogoutButton>
        </TopBarRight>
      </TopBar>

      {/* ── Hero Section ──────────────────────────────── */}
      <Hero>
        <HeroTitle>Welcome back, {user?.name?.split(' ')[0]} 👋</HeroTitle>
        <HeroSub>Create, edit, and collaborate on spreadsheets in real time</HeroSub>
        <CreateButton onClick={() => setShowCreateModal(true)}>
          <Plus size={18} /> New Spreadsheet
        </CreateButton>
      </Hero>

      {/* ── Content ───────────────────────────────────── */}
      <Content>
        {/* My Sheets */}
        <SectionHeader>
          <SectionIcon><FileSpreadsheet size={18} /></SectionIcon>
          <SectionTitle>My Spreadsheets</SectionTitle>
          <SectionCount>{ownedSheets.length}</SectionCount>
        </SectionHeader>

        {ownedSheets.length === 0 ? (
          <EmptyState>
            <EmptyIcon>📄</EmptyIcon>
            <EmptyText>No spreadsheets yet. Click "New Spreadsheet" to get started!</EmptyText>
          </EmptyState>
        ) : (
          <Grid>
            {ownedSheets.map((sheet, i) => (
              <SheetCard key={sheet._id} to={`/sheet/${sheet._id}`} style={{ animationDelay: `${i * 60}ms` }}>
                <CardThumbnail>
                  <GridLines>
                    {Array.from({ length: 12 }).map((_, j) => <span key={j} />)}
                  </GridLines>
                  <div style={{ position: 'absolute', top: 8, right: 8, zIndex: 10 }}>
                    <SheetActionMenu
                      onRename={() => openRenameModal(sheet)}
                      onDelete={() => handleDelete(sheet._id, sheet.title)}
                    />
                  </div>
                </CardThumbnail>
                <CardBody>
                  <CardTitle>{sheet.title}</CardTitle>
                  <CardFooter>
                    <CardMeta><Clock size={12} /> {formatDate(sheet.updatedAt)}</CardMeta>
                    <OwnerBadge>Me</OwnerBadge>
                  </CardFooter>
                </CardBody>
              </SheetCard>
            ))}
          </Grid>
        )}

        {/* Shared with Me */}
        {sharedWithMeSheets.length > 0 && (
          <>
            <SectionHeader>
              <SectionIcon><Users size={18} /></SectionIcon>
              <SectionTitle>Shared with Me</SectionTitle>
              <SectionCount>{sharedWithMeSheets.length}</SectionCount>
            </SectionHeader>

            <Grid>
              {sharedWithMeSheets.map((sheet, i) => (
                <SheetCard key={sheet._id} to={`/sheet/${sheet._id}`} style={{ animationDelay: `${i * 60}ms` }}>
                  <CardThumbnail>
                    <GridLines>
                      {Array.from({ length: 12 }).map((_, j) => <span key={j} />)}
                    </GridLines>
                  </CardThumbnail>
                  <CardBody>
                    <CardTitle>{sheet.title}</CardTitle>
                    <CardFooter>
                      <CardMeta><Clock size={12} /> {formatDate(sheet.updatedAt)}</CardMeta>
                      <OwnerBadge $shared>{sheet.owner.name}</OwnerBadge>
                    </CardFooter>
                  </CardBody>
                </SheetCard>
              ))}
            </Grid>
          </>
        )}
      </Content>

      {/* ── Modals ─────────────────────────────────────── */}
      {showCreateModal && (
        <CreateSheetModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreate}
          isLoading={createSheetMutation.isPending}
        />
      )}

      {renameModal.isOpen && (
        <RenameSheetModal
          currentTitle={renameModal.currentTitle}
          onClose={() => setRenameModal({ ...renameModal, isOpen: false })}
          onRename={handleRename}
          isLoading={renameSheetMutation.isPending}
        />
      )}

      {deleteModal.isOpen && (
        <DeleteConfirmModal
          sheetTitle={deleteModal.sheetTitle}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteModal({ isOpen: false, sheetId: '', sheetTitle: '' })}
          isLoading={deleteSheetMutation.isPending}
        />
      )}
    </Page>
  );
};

export default Dashboard;
