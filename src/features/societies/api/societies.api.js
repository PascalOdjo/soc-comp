import { apiClient } from '@/shared/api/client';

export const societiesApi = {
  getAll: () => apiClient.get('/societies').then((r) => r.data),
  getById: (id) => apiClient.get(`/societies/${id}`).then((r) => r.data),
};
