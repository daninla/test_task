import { apiRequest } from "@/lib/api/client";
import type { Task, TaskStatus } from "@/types";

export interface TaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
}

export const getTasks = (status?: TaskStatus) =>
  apiRequest<Task[]>(`/tasks${status ? `?status=${status}` : ""}`);

export const createTask = (input: TaskInput) =>
  apiRequest<Task>("/tasks", { method: "POST", body: JSON.stringify(input) });

export const updateTask = (id: number, input: TaskInput) =>
  apiRequest<Task>(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });

export const deleteTask = (id: number) =>
  apiRequest<void>(`/tasks/${id}`, { method: "DELETE" });
