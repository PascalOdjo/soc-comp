import { apiClient } from '@/shared/api/client';

export const contractsApi = {
  getByCollaboration: (collabId) =>
    apiClient.get(`/contracts/${collabId}`).then((r) => r.data),
  updateDraft: (collabId, payload) =>
    apiClient.put(`/contracts/${collabId}`, payload).then((r) => r.data),
  accept: (collabId) =>
    apiClient.post(`/contracts/${collabId}/accept`).then((r) => r.data),
};
