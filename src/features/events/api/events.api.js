import { apiClient } from '@/shared/api/client';

export const eventsApi = {
  getAll: () => apiClient.get('/events').then((r) => r.data),
  getById: (id) => apiClient.get(`/events/${id}`).then((r) => r.data),
  create: (payload) => apiClient.post('/events', payload).then((r) => r.data),
  update: (id, payload) => apiClient.put(`/events/${id}`, payload).then((r) => r.data),
  delete: (id) => apiClient.delete(`/events/${id}`).then((r) => r.data),
};
