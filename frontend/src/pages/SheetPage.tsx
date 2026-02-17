import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { useSheetStore } from '@/store/useSheetStore';
import Grid from '@/components/Spreadsheet/Grid';
import Toolbar from '@/components/Spreadsheet/Toolbar';
import FormulaBar from '@/components/FormulaBar';
import ShareModal from '@/components/ShareModal';
import { indexToChar } from '@/utils/sheetUtils';
import { Loader2, Share, Save, ArrowLeft } from 'lucide-react';
import {
  useFetchSheet, useFetchCellHistory, useUpdateSheetTitle, useAddRows, useAddColumns
} from '@/hooks/useSheets';
import {
  Container, Header, TitleInput, ButtonGroup, ActionButton,
  GridContainer, ContextMenu, HistoryItem, HomeButton
} from '@/styles/SheetPage.styles';

const SheetPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    sheet, data, selectedCell, cursors,
    setSheet, setSelectedCell, updateCell, updateCellStyle, saveSheet,
    initSocket, disconnectSocket
  } = useSheetStore();

  const [historyMenu, setHistoryMenu] = useState<{ x: number; y: number; row: number; col: number } | null>(null);
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [title, setTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const { data: initialSheet, isLoading, error, refetch } = useFetchSheet(id);
  const { fetchHistory } = useFetchCellHistory();
  const updateTitleMutation = useUpdateSheetTitle();
  const addRowsMutation = useAddRows(() => refetch());
  const addColumnsMutation = useAddColumns(() => refetch());

  useEffect(() => {
    if (initialSheet) {
      setSheet(initialSheet);
      setTitle(initialSheet.title);
      if (id && user) {
        initSocket(id, user.id, user.name);
      }
    }
    return () => { disconnectSocket(); };
  }, [initialSheet, id, user, setSheet, initSocket, disconnectSocket]);

  const handleTitleChange = async (e: React.FocusEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    if (newTitle === sheet?.title || !id) return;
    try {
      setTitle(newTitle);
      await updateTitleMutation.mutateAsync({ id, title: newTitle });
    } catch {
      setTitle(sheet?.title || '');
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const success = await saveSheet();
      setSaveMessage(success ? 'All changes saved' : 'Failed to save');
      setTimeout(() => setSaveMessage(''), success ? 2000 : 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCellChange = useCallback((row: number, col: number, value: string) => {
    updateCell(row, col, value);
  }, [updateCell]);

  const handleSelectCell = useCallback((pos: { row: number; col: number } | null) => {
    setSelectedCell(pos);
  }, [setSelectedCell]);

  const handleFormat = useCallback((format: string) => {
    if (!selectedCell) return;
    const { row, col } = selectedCell;
    const key = `${row}-${col}`;
    const currentStyle = data[key]?.style || {};

    const styleMap: Record<string, any> = {
      bold: { fontWeight: currentStyle.fontWeight === 'bold' ? 'normal' : 'bold' },
      italic: { fontStyle: currentStyle.fontStyle === 'italic' ? 'normal' : 'italic' },
      underline: { textDecoration: currentStyle.textDecoration === 'underline' ? 'none' : 'underline' },
      color: { color: currentStyle.color === 'red' ? 'black' : 'red' },
    };

    if (styleMap[format]) updateCellStyle(row, col, styleMap[format]);
  }, [selectedCell, data, updateCellStyle]);

  const handleAddRows = useCallback((count: number) => {
    if (id) addRowsMutation.mutate({ id, count });
  }, [id, addRowsMutation]);

  const handleAddColumns = useCallback((count: number) => {
    if (id) addColumnsMutation.mutate({ id, count });
  }, [id, addColumnsMutation]);

  const handleFormulaChange = useCallback((value: string) => {
    if (!selectedCell) return;
    handleCellChange(selectedCell.row, selectedCell.col, value);
  }, [selectedCell, handleCellChange]);

  const handleContextMenu = async (e: React.MouseEvent, row: number, col: number) => {
    e.preventDefault();
    setHistoryMenu({ x: e.clientX, y: e.clientY, row, col });
    try {
      const data = await fetchHistory(id!, row, col);
      setHistoryData(data);
    } catch {
      setHistoryData([]);
    }
  };

  const closeMenu = () => { setHistoryMenu(null); setHistoryData([]); };

  if (isLoading || !sheet) return <div className="flex items-center justify-center h-screen"><Loader2 className="animate-spin w-8 h-8 text-blue-500" /></div>;
  if (error) return <div className="text-red-500 p-8">Error loading sheet. Please try again.</div>;

  return (
    <Container onClick={closeMenu}>
      <Header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <HomeButton onClick={() => navigate('/dashboard')} title="Back to Dashboard">
            <ArrowLeft size={18} />
          </HomeButton>
          <img src="https://www.gstatic.com/images/branding/product/1x/sheets_2020q4_48dp.png" alt="Sheets" width={28} height={28} />
          <TitleInput value={title} onChange={(e) => setTitle(e.target.value)} onBlur={handleTitleChange} />
        </div>
        <ButtonGroup>
          {saveMessage && (
            <span style={{
              fontSize: '0.8rem',
              color: saveMessage.includes('saved') ? '#0d904f' : '#d93025',
              display: 'flex', alignItems: 'center'
            }}>{saveMessage}</span>
          )}
          <ActionButton onClick={handleSave}>
            <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save'}
          </ActionButton>
          <ActionButton $primary onClick={() => setShowShareModal(true)}>
            <Share className="w-4 h-4" /> Share
          </ActionButton>
        </ButtonGroup>
      </Header>

      <Toolbar onFormat={handleFormat} onAddRows={handleAddRows} onAddColumns={handleAddColumns} />
      <FormulaBar
        selectedCell={selectedCell}
        cellValue={selectedCell ? data[`${selectedCell.row}-${selectedCell.col}`]?.value : ''}
        cellFormula={selectedCell ? data[`${selectedCell.row}-${selectedCell.col}`]?.formula : ''}
        onChange={handleFormulaChange}
      />
      <GridContainer>
        {user && (
          <>
            <Grid sheet={sheet} data={data} selectedCell={selectedCell}
              onSelect={handleSelectCell} onChange={handleCellChange} onContextMenu={handleContextMenu} />
            {Object.values(cursors).map(cursor => (
              <div key={cursor.userId} style={{
                position: 'absolute', top: (cursor.row + 1) * 24 + 24, left: (cursor.col + 1) * 100 + 40,
                border: `2px solid ${cursor.color || '#a658f5'}`, width: '100px', height: '24px',
                pointerEvents: 'none', zIndex: 10, transition: 'all 0.1s ease'
              }}>
                <div style={{
                  position: 'absolute', top: -20, left: -2, background: cursor.color || '#a658f5',
                  color: 'white', fontSize: '10px', padding: '2px 4px', borderRadius: '4px', whiteSpace: 'nowrap'
                }}>{cursor.userName}</div>
              </div>
            ))}
          </>
        )}
      </GridContainer>

      {historyMenu && (
        <ContextMenu style={{ top: historyMenu.y, left: historyMenu.x }} onClick={e => e.stopPropagation()}>
          <h4 className="font-bold mb-2 pb-1 border-b">History ({indexToChar(historyMenu.col)}{historyMenu.row + 1})</h4>
          {historyData.length === 0 ? <p className="text-gray-500 text-sm">No history changes found.</p> : (
            historyData.map((h, i) => (
              <HistoryItem key={i}>
                <div className="flex justify-between">
                  <span className="text-xs">
                    {h.oldValue ? (
                      <><span className="text-gray-400">{h.oldValue}</span> → <span className="font-semibold text-gray-800">{h.value}</span></>
                    ) : (
                      <span className="font-semibold text-gray-800">{h.value}</span>
                    )}
                  </span>
                  <span className="text-xs text-gray-500">{new Date(h.timestamp).toLocaleString()}</span>
                </div>
                <div className="text-xs text-gray-400">by {h.userId?.name || 'Unknown'}</div>
              </HistoryItem>
            ))
          )}
        </ContextMenu>
      )}

      {showShareModal && <ShareModal sheetId={sheet._id} onClose={() => setShowShareModal(false)} />}
    </Container>
  );
};

export default SheetPage;
