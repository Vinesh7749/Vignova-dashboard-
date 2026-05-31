import type { ApiResponse, DailyUpdate, Task } from './types';

const GAS_BASE_URL = process.env.NEXT_PUBLIC_GAS_BASE_URL || '';

const buildUrl = (path: string) => `${GAS_BASE_URL}${path}`;

const safeFetch = async <T>(url: string, init?: RequestInit): Promise<ApiResponse<T>> => {
  const response = await fetch(url, init);
  const data = await response.json();
  if (!response.ok) {
    return { success: false, message: data?.message || 'Failed to fetch' };
  }
  return { success: true, data };
};

export const getTasks = async (sheetId?: string, tab?: string) => {
  const params = new URLSearchParams();
  if (sheetId) params.append('sheetId', sheetId);
  if (tab) params.append('tab', tab);
  return safeFetch<Task[]>(buildUrl(`/tasks?${params.toString()}`));
};

export const addTask = async (task: Task) => {
  return safeFetch<Task>(buildUrl('/tasks'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
};

export const updateTask = async (task: Task) => {
  return safeFetch<Task>(buildUrl(`/tasks/${task.id}`), {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
};

export const deleteTask = async (taskId: string) => {
  return safeFetch<{ id: string }>(buildUrl(`/tasks/${taskId}`), {
    method: 'DELETE'
  });
};

export const getDailyUpdates = async () => {
  return safeFetch<DailyUpdate[]>(buildUrl('/updates'));
};

export const addDailyUpdate = async (update: DailyUpdate) => {
  return safeFetch<DailyUpdate>(buildUrl('/updates'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(update)
  });
};
