import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to request headers if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  register: (username, email, password) =>
    api.post('/auth/register', { username, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
};

// Items endpoints
export const itemsAPI = {
  getAll: () => api.get('/items'),
  create: (title, description) =>
    api.post('/items', { title, description }),
  update: (id, title, description, completed) =>
    api.put(`/items/${id}`, { title, description, completed }),
  delete: (id) => api.delete(`/items/${id}`),
};

// Health check
export const health = () => api.get('/health');

export default api;
