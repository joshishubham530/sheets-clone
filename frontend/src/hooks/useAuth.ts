import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import api from '@/lib/api';

export const useLogin = () => {
    const setAuth = useAuthStore((s) => s.setAuth);
    const navigate = useNavigate();

    return useMutation({
        mutationFn: async (data: { email: string; password: string }) => {
            const res = await api.post('/auth/login', data);
            return res.data;
        },
        onSuccess: (data) => {
            setAuth(data.token, data.user);
            navigate('/dashboard');
        },
    });
};

export const useRegister = () => {
    return useMutation({
        mutationFn: async (data: { name: string; email: string; password: string }) => {
            const res = await api.post('/auth/register', data);
            return res.data;
        },
    });
};
