import { message } from 'antd';
import axios from 'axios';
import {
  Fighter,
  Grade,
  Competitor,
  WeightCategory,
  Evaluation,
  PaginatedResult,
  PaginationParams
} from '@afc-evaluation/shared';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';
export const TOKEN_KEY = 'afc-auth-token';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token?: string) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    sessionStorage.removeItem('afc-preview');
    localStorage.removeItem(TOKEN_KEY);
    delete api.defaults.headers.common.Authorization;
  }
};

export const getAuthToken = () => localStorage.getItem(TOKEN_KEY);

// Freeze the role for this page so other tabs cannot change its permissions.
export const previewRole = sessionStorage.getItem('afc-preview');
export function switchPreview(role?: import('../components/Session').Role) {
  if (role) sessionStorage.setItem('afc-preview', role);
  else sessionStorage.removeItem('afc-preview');
  window.location.replace('/');
}
if (previewRole) api.defaults.headers.common['X-AFC-Preview'] = previewRole;

const savedToken = getAuthToken();
if (savedToken) {
  api.defaults.headers.common.Authorization = `Bearer ${savedToken}`;
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (previewRole && error.response?.status === 403 && error.config?.method !== 'get')
      void message.warning('Aperçu en lecture seule. Quittez l’aperçu pour enregistrer des modifications.');
    if (error?.response?.status === 401) {
      setAuthToken();
      if (!window.location.pathname.startsWith('/auth')) {
        window.location.href = '/auth';
      }
    }
    return Promise.reject(error);
  },
);

export const authApi = {
  me: () => api.get<import('../components/Session').Profile>('/auth/me'),
  invite: (data: { email: string; role: 'member' | 'coach' }) =>
    api.post<{ token: string }>('/auth/invitations', data),
  register: (data: { token: string; email: string; password: string }) =>
    api.post<{ accessToken: string; user: { id: string; email: string } }>('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<{ accessToken: string; user: { id: string; email: string } }>('/auth/login', data),
};

export const gradeApi = {
  getAll: () => api.get<Grade[]>('/grades'),
  getById: (id: string) => api.get<Grade>(`/grades/${id}`),
  create: (data: { name: string }) => api.post<Grade>('/grades', data),
  update: (id: string, data: { name: string }) => api.patch<Grade>(`/grades/${id}`, data),
  delete: (id: string) => api.delete(`/grades/${id}`),
};

export const competitorApi = {
  getAll: () => api.get<Competitor[]>('/competitors'),
  getById: (id: string) => api.get<Competitor>(`/competitors/${id}`),
  create: (data: { name: string }) => api.post<Competitor>('/competitors', data),
  update: (id: string, data: { name: string }) => api.patch<Competitor>(`/competitors/${id}`, data),
  delete: (id: string) => api.delete(`/competitors/${id}`),
};

export const weightCategoryApi = {
  getAll: () => api.get<WeightCategory[]>('/weight-categories'),
  getById: (id: string) => api.get<WeightCategory>(`/weight-categories/${id}`),
  create: (data: { name: string }) => api.post<WeightCategory>('/weight-categories', data),
  update: (id: string, data: { name: string }) => api.patch<WeightCategory>(`/weight-categories/${id}`, data),
  delete: (id: string) => api.delete(`/weight-categories/${id}`),
};

export const fighterApi = {
  getAll: (params?: PaginationParams) => {
    const searchParams = new URLSearchParams();
    if (params?.search) searchParams.append('search', params.search);
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());

    const queryString = searchParams.toString();
    return api.get<PaginatedResult<Fighter>>(`/fighters${queryString ? `?${queryString}` : ''}`);
  },
  getById: (id: string) => api.get<Fighter>(`/fighters/${id}`),
  create: (data: FormData) => api.post<Fighter>('/fighters', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id: string, data: FormData) => api.patch<Fighter>(`/fighters/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id: string) => api.delete(`/fighters/${id}`),
};

export const evaluationApi = {
  getAll: () => api.get<Evaluation[]>('/evaluations'),
  getById: (id: string) => api.get<Evaluation>(`/evaluations/${id}`),
  getByFighterId: (fighterId: string) => api.get<Evaluation>(`/evaluations/fighter/${fighterId}`),
  create: (data: Partial<Evaluation>) => api.post<Evaluation>('/evaluations', data),
  update: (id: string, data: Partial<Evaluation>) => api.patch<Evaluation>(`/evaluations/${id}`, data),
  delete: (id: string) => api.delete(`/evaluations/${id}`),
};

export default api;
