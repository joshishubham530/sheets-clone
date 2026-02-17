import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '@/lib/api';
import type { ISheet } from '@/types/sheet';

// ---- Query Hooks ----

export const useFetchSheets = () =>
    useQuery<ISheet[]>({
        queryKey: ['sheets'],
        queryFn: async () => (await api.get('/sheet')).data,
    });

export const useFetchSharedSheets = () =>
    useQuery<ISheet[]>({
        queryKey: ['sharedSheets'],
        queryFn: async () => (await api.get('/sheet/shared/with-me')).data,
    });

export const useFetchSheet = (id?: string) =>
    useQuery<ISheet>({
        queryKey: ['sheet', id],
        queryFn: async () => (await api.get(`/sheet/${id}`)).data,
        enabled: !!id,
    });

export const useFetchCellHistory = () => {
    const fetchHistory = async (sheetId: string, row: number, col: number) => {
        const res = await api.get(`/sheet/${sheetId}/history/${row}/${col}`);
        return res.data;
    };
    return { fetchHistory };
};

export const useFetchUsers = () =>
    useQuery({
        queryKey: ['users'],
        queryFn: async () => (await api.get('/sheet/users/all')).data,
    });

// ---- Mutation Hooks ----

export const useCreateSheet = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (data: { title: string; rows: number; cols: number }) => {
            const res = await api.post('/sheet', data);
            return res.data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['sheets'] });
            navigate(`/sheet/${data._id}`);
        },
    });
};

export const useRenameSheet = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, title }: { id: string; title: string }) => {
            const res = await api.put(`/sheet/${id}`, { title });
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sheets'] });
        },
    });
};

export const useDeleteSheet = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await api.delete(`/sheet/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['sheets'] });
        },
    });
};

export const useUpdateSheetTitle = () =>
    useMutation({
        mutationFn: async ({ id, title }: { id: string; title: string }) => {
            const res = await api.put(`/sheet/${id}`, { title });
            return res.data;
        },
    });

export const useAddRows = (onSuccess?: () => void) =>
    useMutation({
        mutationFn: async ({ id, count }: { id: string; count: number }) => {
            await api.post(`/sheet/${id}/add-rows`, { count });
        },
        onSuccess,
    });

export const useAddColumns = (onSuccess?: () => void) =>
    useMutation({
        mutationFn: async ({ id, count }: { id: string; count: number }) => {
            await api.post(`/sheet/${id}/add-columns`, { count });
        },
        onSuccess,
    });

export const useShareSheet = () =>
    useMutation({
        mutationFn: async ({ sheetId, email, permission }: { sheetId: string; email: string; permission: string }) => {
            const res = await api.post(`/sheet/${sheetId}/share`, { email, permission });
            return res.data;
        },
    });
