import { apiClient } from '@/shared/api/client';

export const paymentsApi = {
  getByCollaboration: (collabId) =>
    apiClient.get(`/payments/${collabId}`).then((r) => r.data),
  payEscrow: (collabId, payload) =>
    apiClient.post(`/payments/${collabId}/escrow`, payload).then((r) => r.data),
};
