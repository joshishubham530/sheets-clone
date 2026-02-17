import { useEffect, useState, useCallback } from 'react';
import io, { Socket } from 'socket.io-client';
import api, { SOCKET_URL } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { evaluateFormula } from '@/utils/formulas';
import type { ISheet } from '@/types/sheet';

export const useSheet = (sheetId: string) => {
    const [sheet, setSheet] = useState<ISheet | null>(null);
    const [socket, setSocket] = useState<Socket | null>(null);
    const { token, user } = useAuthStore();

    useEffect(() => {
        // 1. Fetch initial data
        const fetchSheet = async () => {
            try {
                const res = await api.get(`/sheet/${sheetId}`);
                setSheet(res.data);
            } catch (error) {
                console.error("Failed to load sheet", error);
            }
        };

        fetchSheet();

        // 2. Connect Socket
        const s = io(SOCKET_URL);
        setSocket(s);

        s.emit('join-sheet', sheetId);

        s.on('server-update-cell', (data: { row: number, col: number, value: string, formula?: string, style?: Record<string, any>, userId: string }) => {
            setSheet(prev => {
                if (!prev) return null;
                const key = `${data.row}-${data.col}`;
                return {
                    ...prev,
                    data: {
                        ...prev.data,
                        [key]: {
                            value: data.value,
                            formula: data.formula,
                            style: data.style
                        }
                    }
                };
            });
        });

        return () => {
            s.disconnect();
        };
    }, [sheetId, token]);

    const updateCell = useCallback((row: number, col: number, value: string) => {
        if (!sheet || !socket) return;

        const key = `${row}-${col}`;

        // 1. Optimistic Update (show immediately)
        setSheet(prev => {
            if (!prev) return null;
            return {
                ...prev,
                data: {
                    ...prev.data,
                    [key]: {
                        value: value.startsWith('=') ? String(evaluateFormula(value, prev.data)) : value,
                        formula: value.startsWith('=') ? value : undefined
                    }
                }
            };
        });

        // 2. Emit the raw input to server (server will evaluate it)
        socket.emit('client-update-cell', {
            sheetId,
            row,
            col,
            value, // Send the raw value (formula or regular value)
            userId: user?.id
        });
    }, [sheet, socket, sheetId, user]);

    return { sheet, updateCell };
};
