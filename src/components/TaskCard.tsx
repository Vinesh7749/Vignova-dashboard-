'use client';

import { motion } from 'framer-motion';
import type { Task } from '@/lib/types';

interface TaskCardProps {
  task: Task;
  onQuickEdit: (task: Task) => void;
}

const statusClasses: Record<string, string> = {
  Pending: 'bg-amber-400/10 text-amber-200',
  'In Progress': 'bg-sky-400/10 text-sky-200',
  Review: 'bg-violet-400/10 text-violet-200',
  Completed: 'bg-emerald-400/10 text-emerald-200',
  Blocked: 'bg-rose-400/10 text-rose-200'
};

export function TaskCard({ task, onQuickEdit }: TaskCardProps) {
  return (
    <motion.div
      layout
      whileHover={{ y: -2 }}
      className="mb-4 rounded-3xl border border-white/10 bg-slate-900/80 p-4 shadow-soft"
      draggable
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-white">{task.title}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-400">{task.project}</p>
        </div>
        <button
          type="button"
          className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/10"
          onClick={() => onQuickEdit(task)}
        >
          Quick edit
        </button>
      </div>
      <div className="mt-4 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
        <span>Owner: <span className="text-white">{task.owner}</span></span>
        <span>Deadline: <span className="text-white">{task.deadline}</span></span>
        <span>Priority: <span className="text-white">{task.priority}</span></span>
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${statusClasses[task.status]}`}>{task.status}</span>
      </div>
    </motion.div>
  );
}
