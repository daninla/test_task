import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createTask, deleteTask, getTasks, updateTask, type TaskInput } from './tasks';
import type { TaskStatus } from '@/types';

export function useTasks(status?: TaskStatus, enabled = true) {
  return useQuery({
    queryKey: ['tasks', status ?? 'all'],
    queryFn: () => getTasks(status),
    enabled,
  });
}

export function useTaskActions(onSuccess: (message: string) => void, onError: (message: string) => void) {
  const queryClient = useQueryClient();
  const invalidateTasks = () => queryClient.invalidateQueries({ queryKey: ['tasks'] });
  const create = useMutation({
    mutationFn: createTask,
    onSuccess: () => { onSuccess('Завдання додано'); void invalidateTasks(); },
    onError: (error: Error) => onError(error.message),
  });
  const update = useMutation({
    mutationFn: ({ id, input }: { id: number; input: TaskInput }) => updateTask(id, input),
    onSuccess: () => { onSuccess('Зміни збережено'); void invalidateTasks(); },
    onError: (error: Error) => onError(error.message),
  });
  const remove = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => { onSuccess('Завдання видалено'); void invalidateTasks(); },
    onError: (error: Error) => onError(error.message),
  });
  return { create, update, remove };
}
