import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the Tenant ID and Auth Token
api.interceptors.request.use((config) => {
    const tenantId = localStorage.getItem('tenantId');
    const token = localStorage.getItem('accessToken');

    if (tenantId) {
        config.headers['X-Tenant-ID'] = tenantId;
    }

    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
});

export const authService = {
    login: (data: any) => api.post('/auth/login', data),
    register: (data: any) => api.post('/auth/register', data),
};

export const memberService = {
    list: (params: any) => api.get('/church/members', { params }),
    create: (data: any) => api.post('/church/members', data),
    update: (id: string, data: any) => api.patch(`/church/members/${id}`, data),
    delete: (id: string) => api.delete(`/church/members/${id}`),
};

export const paymentService = {
    initiateSubscription: (data: any) => api.post('/payments/initiate-subscription', data),
};

export default api;
