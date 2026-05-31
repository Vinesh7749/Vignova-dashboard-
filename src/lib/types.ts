export type Status = 'Pending' | 'In Progress' | 'Review' | 'Completed' | 'Blocked';
export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  owner: string;
  status: Status;
  priority: Priority;
  deadline: string;
  updatedAt: string;
  project: string;
}

export interface DailyUpdate {
  id: string;
  owner: string;
  today: string;
  blockers: string;
  tomorrow: string;
  updatedAt: string;
  completed: boolean;
}

export interface Project {
  id: string;
  name: string;
  status: 'Active' | 'Complete' | 'Paused';
  completion: number;
  owner: string;
}

export interface SpreadsheetTab {
  name: string;
  sheetId: string;
}

export interface Spreadsheet {
  id: string;
  title: string;
  tabs: SpreadsheetTab[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}
