'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const navItems = [
  'Dashboard',
  'Master Tasks',
  'Projects',
  'Daily Updates',
  'Deadlines',
  'Team Tracker',
  'Google Sheets Sync'
];

interface SidebarProps {
  active: string;
  onChange: (section: string) => void;
}

export function Sidebar({ active, onChange }: SidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <aside className="relative border-r border-white/10 bg-slate-950/90 p-4 text-slate-200 shadow-soft lg:min-h-screen lg:w-[280px]">
      <div className="flex items-center justify-between gap-4 px-2 pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-cyan-300/70">Vignova</p>
          <h2 className="mt-3 text-xl font-semibold text-white">Founder Ops</h2>
        </div>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-slate-100 transition hover:bg-white/10 lg:hidden"
          onClick={() => setOpen((current) => !current)}
        >
          <span className="text-lg">☰</span>
        </button>
      </div>
      <nav className={`${open ? 'block' : 'hidden'} lg:block`}>
        <div className="space-y-2">
          {navItems.map((item) => {
            const selected = item === active;
            return (
              <motion.button
                key={item}
                type="button"
                whileHover={{ x: 6 }}
                className={`flex w-full items-center justify-between rounded-3xl border p-4 text-left text-sm transition ${
                  selected
                    ? 'border-cyan-400/20 bg-cyan-400/10 text-white shadow-xl'
                    : 'border-white/5 bg-white/5 text-slate-300 hover:border-white/10 hover:bg-white/10'
                }`}
                onClick={() => {
                  onChange(item);
                  setOpen(false);
                }}
              >
                <span>{item}</span>
                <span className="text-xs text-slate-400">→</span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
