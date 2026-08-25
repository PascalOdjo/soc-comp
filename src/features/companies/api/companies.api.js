import { apiClient } from '@/shared/api/client';

export const companiesApi = {
  getAll: () => apiClient.get('/companies').then((r) => r.data),
  getById: (id) => apiClient.get(`/companies/${id}`).then((r) => r.data),
};
