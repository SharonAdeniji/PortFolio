import axios from 'axios'
import { API_URL } from '@/config/api'

const api = axios.create({
  baseURL: API_URL,
})

// Add JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Projects API
export const projectsAPI = {
  getAll: () => api.get('/projects'),
  getById: (id: string) => api.get(`/projects/${id}`),
  create: (data: FormData) => api.post('/projects', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id: string, data: FormData) => api.put(`/projects/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id: string) => api.delete(`/projects/${id}`),
}

// Messages API
export const messagesAPI = {
  getAll: () => api.get('/messages'),
  submit: (data: any) => api.post('/messages', data),
  markAsRead: (id: string) => api.patch(`/messages/${id}/read`),
}

// Auth API
export const authAPI = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
  getCurrentUser: () => api.get('/auth/me'),
}

export default api
