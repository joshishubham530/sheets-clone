import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8008/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
        const { state } = JSON.parse(stored);
        if (state?.token) {
            config.headers.Authorization = `Bearer ${state.token}`;
        }
    }
    return config;
});

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:8008';
export default api;

