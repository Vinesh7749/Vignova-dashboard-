'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { DailyUpdate } from '@/lib/types';

interface DailyUpdatesProps {
  updates: DailyUpdate[];
  setUpdates: React.Dispatch<React.SetStateAction<DailyUpdate[]>>;
  onAddUpdate?: (update: DailyUpdate) => Promise<void>;
}

export function DailyUpdates({ updates, setUpdates, onAddUpdate }: DailyUpdatesProps) {
  const [owner, setOwner] = useState('');
  const [today, setToday] = useState('');
  const [blockers, setBlockers] = useState('');
  const [tomorrow, setTomorrow] = useState('');

  const updatedOwners = useMemo(() => updates.map((update) => update.owner), [updates]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!owner || !today) return;

    const newUpdate: DailyUpdate = {
      id: `update-${Date.now()}`,
      owner,
      today,
      blockers,
      tomorrow,
      updatedAt: new Date().toISOString().slice(0, 10),
      completed: true
    };

    setUpdates((current) => [newUpdate, ...current]);
    setOwner('');
    setToday('');
    setBlockers('');
    setTomorrow('');

    if (onAddUpdate) {
      await onAddUpdate(newUpdate);
    }
  };

  return (
    <section className="card-glass p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Daily updates</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Team pulse</h2>
        </div>
        <span className="rounded-2xl bg-white/5 px-4 py-2 text-sm text-slate-300">Quick status reviews</span>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            placeholder="Your name"
            value={owner}
            onChange={(event) => setOwner(event.target.value)}
          />
          <input
            className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            placeholder="Tomorrow plan"
            value={tomorrow}
            onChange={(event) => setTomorrow(event.target.value)}
          />
        </div>
        <textarea
          rows={3}
          className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          placeholder="Today’s work"
          value={today}
          onChange={(event) => setToday(event.target.value)}
        />
        <textarea
          rows={2}
          className="w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
          placeholder="Blockers"
          value={blockers}
          onChange={(event) => setBlockers(event.target.value)}
        />
        <button
          type="submit"
          className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Submit update
        </button>
      </form>

      <div className="mt-6 grid gap-4">
        {updates.map((update) => (
          <motion.div
            key={update.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-slate-900/80 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-white">{update.owner}</h3>
                <p className="text-xs text-slate-400">Updated {update.updatedAt}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs ${update.completed ? 'bg-emerald-500/10 text-emerald-200' : 'bg-amber-400/10 text-amber-200'}`}>{update.completed ? 'Online' : 'Pending'}</span>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <p><span className="font-medium text-white">Today:</span> {update.today}</p>
              <p><span className="font-medium text-white">Blockers:</span> {update.blockers || 'No blockers reported'}</p>
              <p><span className="font-medium text-white">Tomorrow:</span> {update.tomorrow || 'Not set'}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-slate-950/90 p-4 text-sm text-slate-300">
        <p>
          Missing updates from: <span className="text-white">{['Aarav', 'Priya', 'Rohan', 'Simran'].filter((name) => !updatedOwners.includes(name)).join(', ') || 'All team members have updated'}</span>
        </p>
      </div>
    </section>
  );
}
