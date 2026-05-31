import type { ApiResponse, DailyUpdate, Task } from './types';

const GAS_BASE_URL = process.env.NEXT_PUBLIC_GAS_BASE_URL || '';

const normalizeUrl = (path: string) => {
  const base = GAS_BASE_URL.replace(/\/+$/g, '');
  const suffix = path.replace(/^\/+/, '');
  return `${base}/${suffix}`;
};

const safeFetch = async <T>(url: string, init?: RequestInit): Promise<ApiResponse<T>> => {
  if (!GAS_BASE_URL) {
    throw new Error('NEXT_PUBLIC_GAS_BASE_URL is not configured');
  }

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
  return safeFetch<Task[]>(normalizeUrl(`/tasks?${params.toString()}`));
};

export const addTask = async (task: Task) => {
  return safeFetch<Task>(normalizeUrl('/tasks'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
};

export const updateTask = async (task: Task) => {
  return safeFetch<Task>(
    normalizeUrl(`/tasks/${task.id}?_method=PATCH`),
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task)
    }
  );
};

export const deleteTask = async (taskId: string) => {
  return safeFetch<{ id: string }>(
    normalizeUrl(`/tasks/${taskId}?_method=DELETE`),
    {
      method: 'POST'
    }
  );
};

export const getDailyUpdates = async () => {
  return safeFetch<DailyUpdate[]>(normalizeUrl('/updates'));
};

export const addDailyUpdate = async (update: DailyUpdate) => {
  return safeFetch<DailyUpdate>(normalizeUrl('/updates'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(update)
  });
};
