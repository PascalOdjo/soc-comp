import { apiClient } from '@/shared/api/client';

export const tasksApi = {
  getAll: () => apiClient.get('/tasks').then((r) => r.data),
  getById: (id) => apiClient.get(`/tasks/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post('/tasks', payload).then((r) => r.data),
  update: (id, payload) => apiClient.put(`/tasks/${id}`, payload).then((r) => r.data),
  delete: (id) => apiClient.delete(`/tasks/${id}`).then((r) => r.data),
};
