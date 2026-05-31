'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { Task, Status } from '@/lib/types';
import { TaskCard } from './TaskCard';

const columns: Status[] = ['Pending', 'In Progress', 'Review', 'Completed'];
const priorities: Array<'Low' | 'Medium' | 'High'> = ['Low', 'Medium', 'High'];

interface KanbanBoardProps {
  tasks: Task[];
  onTaskUpdate: (task: Task) => void;
}

export function KanbanBoard({ tasks, onTaskUpdate }: KanbanBoardProps) {
  const [editTarget, setEditTarget] = useState<Task | null>(null);

  const tasksByStatus = useMemo(
    () => columns.map((status) => ({ status, items: tasks.filter((task) => task.status === status) })),
    [tasks]
  );

  const handleDrop = (event: React.DragEvent<HTMLDivElement>, status: Status) => {
    event.preventDefault();
    const taskId = event.dataTransfer.getData('text/plain');
    const task = tasks.find((item) => item.id === taskId);
    if (task && task.status !== status) {
      onTaskUpdate({ ...task, status, updatedAt: new Date().toISOString().slice(0, 10) });
    }
  };

  const handleDragStart = (event: React.DragEvent<HTMLDivElement>, id: string) => {
    event.dataTransfer.setData('text/plain', id);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-4">
        {tasksByStatus.map(({ status, items }) => (
          <div
            key={status}
            onDrop={(event) => handleDrop(event, status)}
            onDragOver={(event) => event.preventDefault()}
            className="rounded-3xl border border-white/10 bg-slate-950/80 p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">{status}</h3>
              <span className="text-xs text-slate-500">{items.length}</span>
            </div>
            <div className="space-y-3">
              {items.map((task) => (
                <div key={task.id} draggable onDragStart={(event) => handleDragStart(event, task.id)}>
                  <TaskCard task={task} onQuickEdit={setEditTarget} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {editTarget ? (
        <div className="card-glass border border-white/10 p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Edit task</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{editTarget.title}</h3>
            </div>
            <button
              type="button"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
              onClick={() => setEditTarget(null)}
            >
              Close
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-300">
              Owner
              <input
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                value={editTarget.owner}
                onChange={(event) => setEditTarget({ ...editTarget, owner: event.target.value })}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Deadline
              <input
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                value={editTarget.deadline}
                onChange={(event) => setEditTarget({ ...editTarget, deadline: event.target.value })}
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Status
              <select
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                value={editTarget.status}
                onChange={(event) => setEditTarget({ ...editTarget, status: event.target.value as Status })}
              >
                {columns.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Priority
              <select
                className="w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                value={editTarget.priority}
                onChange={(event) => setEditTarget({ ...editTarget, priority: event.target.value as typeof priorities[number] })}
              >
                {priorities.map((priority) => (
                  <option key={priority} value={priority}>{priority}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              onClick={() => {
                if (editTarget) {
                  onTaskUpdate({ ...editTarget, updatedAt: new Date().toISOString().slice(0, 10) });
                  setEditTarget(null);
                }
              }}
            >
              Save changes
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
