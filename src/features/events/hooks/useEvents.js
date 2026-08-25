import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { eventsApi } from '../api/events.api';
import * as mockApi from '@/shared/api/mockClient';

export const eventsKeys = {
  all: ['events'],
  detail: (id) => ['events', id],
};

export function useEvents(options = {}) {
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

  return useQuery({
    queryKey: eventsKeys.all,
    queryFn: () => (useMock ? Promise.resolve(mockApi.listEvents()) : eventsApi.getAll()),
    ...options,
  });
}

export function useEvent(id, options = {}) {
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

  return useQuery({
    queryKey: eventsKeys.detail(id),
    queryFn: () =>
      useMock
        ? Promise.resolve(mockApi.listEvents().find((e) => e.id === id) ?? null)
        : eventsApi.getById(id),
    enabled: Boolean(id),
    ...options,
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

  return useMutation({
    mutationFn: ({ societyId, data }) =>
      useMock
        ? Promise.resolve(mockApi.createEvent(societyId, data))
        : eventsApi.create({ societyId, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: eventsKeys.all });
    },
  });
}
