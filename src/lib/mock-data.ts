import type { DailyUpdate, Project, Spreadsheet, Task } from './types';

export const defaultTasks: Task[] = [
  {
    id: 'task-001',
    title: 'Launch sprint planning cadence',
    owner: 'Aarav',
    status: 'Pending',
    priority: 'High',
    deadline: 'Today',
    updatedAt: '2026-05-30',
    project: 'Operations OS'
  },
  {
    id: 'task-002',
    title: 'Finalize launch checklist for frontend',
    owner: 'Priya',
    status: 'In Progress',
    priority: 'Medium',
    deadline: 'Tomorrow',
    updatedAt: '2026-05-29',
    project: 'Development Operations'
  },
  {
    id: 'task-003',
    title: 'Review onboarding funnel experiment',
    owner: 'Rohan',
    status: 'Review',
    priority: 'High',
    deadline: 'Today',
    updatedAt: '2026-05-30',
    project: 'Marketing Operations'
  },
  {
    id: 'task-004',
    title: 'Close weekly blocker report',
    owner: 'Simran',
    status: 'Completed',
    priority: 'Low',
    deadline: 'Yesterday',
    updatedAt: '2026-05-30',
    project: 'Company Operations'
  }
];

export const defaultUpdates: DailyUpdate[] = [
  {
    id: 'update-001',
    owner: 'Aarav',
    today: 'Designed operations dashboard layout and task flow.',
    blockers: 'Need final sheet structure from leadership.',
    tomorrow: 'Wireframe founder panel and sync flows.',
    updatedAt: '2026-05-30',
    completed: true
  },
  {
    id: 'update-002',
    owner: 'Priya',
    today: 'Completed frontend task card UX and animation.',
    blockers: 'Awaiting final priority rules for backlog.',
    tomorrow: 'Add quick edit and modal support.',
    updatedAt: '2026-05-30',
    completed: true
  },
  {
    id: 'update-003',
    owner: 'Rohan',
    today: 'Validated Google Sheets sync architecture.',
    blockers: 'Need Apps Script endpoint sample.',
    tomorrow: 'Build sample API client in app.',
    updatedAt: '2026-05-30',
    completed: false
  }
];

export const defaultProjects: Project[] = [
  {
    id: 'proj-001',
    name: 'Operations OS MVP',
    status: 'Active',
    completion: 58,
    owner: 'Aarav'
  },
  {
    id: 'proj-002',
    name: 'Growth Marketing Sprint',
    status: 'Active',
    completion: 76,
    owner: 'Rohan'
  },
  {
    id: 'proj-003',
    name: 'Company Operations Plan',
    status: 'Paused',
    completion: 42,
    owner: 'Simran'
  }
];

export const defaultSheets: Spreadsheet[] = [
  {
    id: 'sheet-dev-001',
    title: 'Development Operations',
    tabs: [
      { name: 'Frontend', sheetId: 'frontend' },
      { name: 'Backend', sheetId: 'backend' },
      { name: 'Questions', sheetId: 'questions' },
      { name: 'Bugs', sheetId: 'bugs' },
      { name: 'Features', sheetId: 'features' }
    ]
  },
  {
    id: 'sheet-mkt-001',
    title: 'Marketing Operations',
    tabs: [
      { name: 'Campaigns', sheetId: 'campaigns' },
      { name: 'Analytics', sheetId: 'analytics' },
      { name: 'Content', sheetId: 'content' }
    ]
  },
  {
    id: 'sheet-co-001',
    title: 'Company Operations',
    tabs: [
      { name: 'Tasks', sheetId: 'tasks' },
      { name: 'Employees', sheetId: 'employees' },
      { name: 'Daily Updates', sheetId: 'daily_updates' },
      { name: 'Legal', sheetId: 'legal' },
      { name: 'Finance', sheetId: 'finance' }
    ]
  }
];
