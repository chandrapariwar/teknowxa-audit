import axios from 'axios';

// ✅ FIXED: baseURL correct - backend expects /api prefix
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.config?.url);
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// User APIs
export const userAPI = {
  getAll: (params?: any) => api.get('/api/v1/users', { params }),
  getById: (id: string) => api.get(`/api/v1/users/${id}`),
  create: (data: any) => api.post('/api/v1/users', data),
  update: (id: string, data: any) => api.put(`/api/v1/users/${id}`, data),
  delete: (id: string) => api.delete(`/api/v1/users/${id}`),
};

// Subscription APIs
export const subscriptionAPI = {
  getAll: (params?: any) => api.get('/api/v1/subscriptions', { params }),
  getById: (id: string) => api.get(`/api/v1/subscriptions/${id}`),
  create: (data: any) => api.post('/api/v1/subscriptions', data),
  update: (id: string, data: any) => api.put(`/api/v1/subscriptions/${id}`, data),
  delete: (id: string) => api.delete(`/api/v1/subscriptions/${id}`),
};

// Dashboard APIs
export const dashboardAPI = {
  getStats: () => api.get('/api/v1/dashboard/stats'),
  getActivity: () => api.get('/api/v1/dashboard/activity'),
  getMetrics: () => api.get('/api/v1/dashboard/metrics'),
  getApiMonitor: () => api.get('/api/v1/dashboard/api-monitor'),
  getRulesEngine: () => api.get('/api/v1/dashboard/rules-engine'),
  getQuickStats: () => api.get('/api/v1/dashboard/quick-stats'),
  getFindingsDistribution: () => api.get('/api/v1/dashboard/findings-distribution'),
};

// AI APIs
export const aiAPI = {
  getLogs: (params?: any) => api.get('/api/v1/ai/logs', { params }),
  getAnalytics: () => api.get('/api/v1/ai/analytics'),
  retry: (id: string) => api.post(`/api/v1/ai/retry/${id}`),
};

// Monitoring APIs
export const monitoringAPI = {
  getAPIMetrics: () => api.get('/api/v1/monitoring/api'),
  getSystemMetrics: () => api.get('/api/v1/monitoring/system'),
  getLogs: (params?: any) => api.get('/api/v1/monitoring/logs', { params }),
  getStats: (hours?: number) => api.get('/api/v1/monitoring/stats', { params: { hours } }),
};

// Reports APIs
export const reportsAPI = {
  getAll: (params?: any) => api.get('/api/v1/reports', { params }),
  getById: (id: string) => api.get(`/api/v1/reports/${id}`),
  upload: (data: FormData) => api.post('/api/v1/reports/upload', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id: string) => api.delete(`/api/v1/reports/${id}`),
  download: (id: string) => api.get(`/api/v1/reports/${id}/download`, {
    responseType: 'blob',
  }),
};

// Rules APIs
export const rulesAPI = {
  getAll: (params?: any) => api.get('/api/v1/rules', { params }),
  getById: (id: string) => api.get(`/api/v1/rules/${id}`),
  create: (data: any) => api.post('/api/v1/rules', data),
  update: (id: string, data: any) => api.put(`/api/v1/rules/${id}`, data),
  delete: (id: string) => api.delete(`/api/v1/rules/${id}`),
  toggle: (id: string, active: boolean) => api.patch(`/api/v1/rules/${id}/toggle`, null, { params: { active } }),
  execute: (id: string) => api.post(`/api/v1/rules/${id}/execute`),
  executeAll: () => api.post('/api/v1/rules/execute'),
};

// Findings APIs
export const findingsAPI = {
  getAll: (params?: any) => api.get('/api/v1/findings', { params }),
  getById: (id: string) => api.get(`/api/v1/findings/${id}`),
  update: (id: string, data: any) => api.put(`/api/v1/findings/${id}`, data),
  delete: (id: string) => api.delete(`/api/v1/findings/${id}`),
  resolve: (id: string) => api.post(`/api/v1/findings/${id}/resolve`),
};

// Auth APIs
export const authAPI = {
  login: (data: any) => api.post('/api/v1/auth/login', data),
  logout: () => api.post('/api/v1/auth/logout'),
  getCurrentUser: () => api.get('/api/v1/auth/me'),
  changePassword: (data: any) => api.post('/api/v1/auth/change-password', data),
  register: (data: any) => api.post('/api/v1/auth/register', data),
  forgotPassword: (email: string) => api.post('/api/v1/auth/forgot-password', { email }),
  resetPassword: (token: string, password: string) => api.post('/api/v1/auth/reset-password', { token, password }),
};

// Security Events APIs
export const securityAPI = {
  getAll: (params?: any) => api.get('/api/v1/security/events', { params }),
  getById: (id: string) => api.get(`/api/v1/security/events/${id}`),
  resolve: (id: string) => api.post(`/api/v1/security/events/${id}/resolve`),
};

// Medical Reports APIs
export const medicalAPI = {
  getAll: (params?: any) => api.get('/api/v1/medical/reports', { params }),
  getById: (id: string) => api.get(`/api/v1/medical/reports/${id}`),
  validate: (id: string) => api.post(`/api/v1/medical/reports/${id}/validate`),
  reject: (id: string, reason: string) => api.post(`/api/v1/medical/reports/${id}/reject`, { reason }),
};

// Companies APIs
export const companiesAPI = {
  getAll: (params?: any) => api.get('/api/v1/companies', { params }),  // ✅ Added /api
  getById: (id: string) => api.get(`/api/v1/companies/${id}`),
  create: (data: any) => api.post('/api/v1/companies', data),
  update: (id: string, data: any) => api.put(`/api/v1/companies/${id}`, data),
  delete: (id: string) => api.delete(`/api/v1/companies/${id}`),
};

export default api;