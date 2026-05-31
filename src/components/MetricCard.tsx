'use client';

import { motion } from 'framer-motion';

interface MetricCardProps {
  label: string;
  value: string | number;
  accent: 'accent' | 'danger' | 'success' | 'warning';
}

const accentClasses = {
  accent: 'from-cyan-400 to-sky-600',
  danger: 'from-rose-500 to-orange-400',
  success: 'from-emerald-400 to-teal-500',
  warning: 'from-amber-400 to-orange-500'
};

export function MetricCard({ label, value, accent }: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-glass overflow-hidden p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
        </div>
        <div className={`h-12 w-12 rounded-3xl bg-gradient-to-br ${accentClasses[accent]} shadow-[0_20px_60px_-30px_rgba(56,189,248,0.7)]`} />
      </div>
    </motion.div>
  );
}
