'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sidebar } from '@/components/Sidebar';
import { MetricCard } from '@/components/MetricCard';
import { KanbanBoard } from '@/components/KanbanBoard';
import { DailyUpdates } from '@/components/DailyUpdates';
import { FounderPanel } from '@/components/FounderPanel';
import { ExcelImport } from '@/components/ExcelImport';
import { GoogleSheetsSync } from '@/components/GoogleSheetsSync';
import { defaultTasks, defaultUpdates, defaultProjects, defaultSheets } from '@/lib/mock-data';
import type { Task, DailyUpdate, Project, Spreadsheet } from '@/lib/types';

const INITIAL_TASKS = defaultTasks;
const INITIAL_UPDATES = defaultUpdates;

export default function Home() {
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [updates, setUpdates] = useState<DailyUpdate[]>(INITIAL_UPDATES);
  const [projects] = useState<Project[]>(defaultProjects);
  const [sheets] = useState<Spreadsheet[]>(defaultSheets);

  const metrics = useMemo(() => {
    const pendingTasks = tasks.filter((task) => task.status === 'Pending').length;
    const dueToday = tasks.filter((task) => task.deadline === 'Today').length;
    const activeProjects = projects.filter((project) => project.status !== 'Complete').length;
    const productivity = Math.round((tasks.filter((task) => task.status === 'Completed').length / Math.max(tasks.length, 1)) * 100);
    return { pendingTasks, dueToday, activeProjects, productivity };
  }, [projects, tasks]);

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks((current) => current.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };

  return (
    <div className="min-h-screen">
      <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
        <Sidebar active={activeSection} onChange={setActiveSection} />
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="mb-8 flex flex-col gap-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Founder operating system</p>
                <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Vignova Operations Dashboard</h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  A lightweight startup operations hub for task flow, team updates, and Google Sheets sync.
                </p>
              </div>
              <div className="hidden rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200 shadow-soft sm:block">
                Premium founder visibility, built for execution.
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <MetricCard label="Pending Tasks" value={metrics.pendingTasks} accent="warning" />
              <MetricCard label="Tasks Due Today" value={metrics.dueToday} accent="danger" />
              <MetricCard label="Active Projects" value={metrics.activeProjects} accent="accent" />
              <MetricCard label="Team Productivity" value={`${metrics.productivity}%`} accent="success" />
            </div>
          </div>

          <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="card-glass p-6">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Master Tasks</p>
                  <h2 className="mt-3 text-xl font-semibold text-white">Kanban work board</h2>
                </div>
                <div className="rounded-2xl bg-slate-900/80 px-4 py-2 text-sm text-slate-300">Live operational board</div>
              </div>
              <KanbanBoard tasks={tasks} onTaskUpdate={handleTaskUpdate} />
            </div>

            <div className="flex flex-col gap-6">
              <FounderPanel tasks={tasks} updates={updates} projects={projects} />
              <ExcelImport />
            </div>
          </motion.section>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <DailyUpdates updates={updates} setUpdates={setUpdates} />
            <GoogleSheetsSync sheets={sheets} />
          </div>
        </main>
      </div>
    </div>
  );
}
