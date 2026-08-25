import { apiClient } from '@/shared/api/client';

export const messagesApi = {
  getThreads: () => apiClient.get('/messages/threads').then((r) => r.data),
  getThread: (id) => apiClient.get(`/messages/threads/${id}`).then((r) => r.data),
  sendMessage: (threadId, payload) =>
    apiClient.post(`/messages/threads/${threadId}`, payload).then((r) => r.data),
};
