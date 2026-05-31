'use client';

import { motion } from 'framer-motion';
import type { DailyUpdate, Project, Task } from '@/lib/types';

interface FounderPanelProps {
  tasks: Task[];
  updates: DailyUpdate[];
  projects: Project[];
}

export function FounderPanel({ tasks, updates, projects }: FounderPanelProps) {
  const delayed = tasks.filter((task) => task.deadline === 'Yesterday' || task.deadline === 'Overdue').length;
  const blockers = updates.filter((update) => update.blockers.trim().length > 0).length;
  const completion = Math.round(projects.reduce((sum, project) => sum + project.completion, 0) / Math.max(projects.length, 1));
  const overdue = tasks.filter((task) => task.deadline === 'Yesterday' || task.deadline === 'Overdue').length;
  const activeEmployees = Array.from(new Set(updates.map((update) => update.owner))).length;

  return (
    <div className="card-glass p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Founder control panel</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Company pulse</h2>
        </div>
        <span className="rounded-2xl bg-white/5 px-4 py-2 text-sm text-slate-300">High-level status</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Delayed tasks</p>
          <p className="mt-3 text-3xl font-semibold text-white">{delayed}</p>
          <p className="mt-2 text-sm text-slate-400">Tasks that need founder attention.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Overdue deadlines</p>
          <p className="mt-3 text-3xl font-semibold text-white">{overdue}</p>
          <p className="mt-2 text-sm text-slate-400">Clear path for urgent handoff.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Project completion</p>
          <p className="mt-3 text-3xl font-semibold text-white">{completion}%</p>
          <p className="mt-2 text-sm text-slate-400">Average progress across active projects.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Operational blockers</p>
          <p className="mt-3 text-3xl font-semibold text-white">{blockers}</p>
          <p className="mt-2 text-sm text-slate-400">Team updates with blocking issues.</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Active contributors</p>
          <p className="mt-3 text-3xl font-semibold text-white">{activeEmployees}</p>
          <p className="mt-2 text-sm text-slate-400">Daily update participants.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5">
          <p className="text-sm text-slate-400">Founder note</p>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Focus on execution, not complexity. This dashboard keeps team commitments visible and task flow simple.
          </p>
        </div>
      </div>
    </div>
  );
}
