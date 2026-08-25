import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tasksApi } from '../api/tasks.api';
import * as mockApi from '@/shared/api/mockClient';

export const tasksKeys = {
  all: ['tasks'],
  detail: (id) => ['tasks', id],
};

export function useTasks(options = {}) {
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

  return useQuery({
    queryKey: tasksKeys.all,
    queryFn: () => (useMock ? Promise.resolve(mockApi.listTasks()) : tasksApi.getAll()),
    ...options,
  });
}

export function useTask(id, options = {}) {
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

  return useQuery({
    queryKey: tasksKeys.detail(id),
    queryFn: () =>
      useMock
        ? Promise.resolve(mockApi.listTasks().find((t) => t.id === id) ?? null)
        : tasksApi.getById(id),
    enabled: Boolean(id),
    ...options,
  });
}

export function useCreateTask() {
  const queryClient = useQueryClient();
  const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

  return useMutation({
    mutationFn: ({ companyId, data }) =>
      useMock
        ? Promise.resolve(mockApi.createTask(companyId, data))
        : tasksApi.create({ companyId, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tasksKeys.all });
    },
  });
}
