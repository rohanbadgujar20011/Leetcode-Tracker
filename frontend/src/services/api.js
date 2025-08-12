import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
});

// Attach token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global 401 handler
api.interceptors.response.use(
  (resp) => resp,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const AuthService = {
  login: (email, password) => api.post('/auth/login', { email, password }).then((r) => r.data),
  register: (name, email, password) => api.post('/auth/register', { name, email, password }).then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data),
};

// Problems
export const ProblemService = {
  create: (payload) => api.post('/problems', payload).then((r) => r.data),
  list: (params) => api.get('/problems', { params }).then((r) => r.data),
  get: (id) => api.get(`/problems/${id}`).then((r) => r.data),
  update: (id, payload) => api.put(`/problems/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/problems/${id}`).then((r) => r.data),
  stats: () => api.get('/problems/me/stats/summary').then((r) => r.data),
};


