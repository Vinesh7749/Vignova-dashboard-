'use client';

import { motion } from 'framer-motion';
import type { Spreadsheet } from '@/lib/types';

interface GoogleSheetsSyncProps {
  sheets: Spreadsheet[];
}

export function GoogleSheetsSync({ sheets }: GoogleSheetsSyncProps) {
  return (
    <section className="card-glass p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Google Sheets sync</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Sheet architecture</h2>
        </div>
        <button type="button" className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
          Sync now
        </button>
      </div>

      <p className="text-sm text-slate-400">Dashboard communicates with Google Sheets through a Google Apps Script API layer. Employees do not edit sheets directly.</p>

      <div className="mt-6 space-y-4">
        {sheets.map((sheet) => (
          <motion.div
            key={sheet.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/10 bg-slate-950/80 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-semibold text-white">{sheet.title}</h3>
              <span className="rounded-2xl bg-white/5 px-3 py-1 text-xs text-slate-300">{sheet.tabs.length} tabs</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {sheet.tabs.map((tab) => (
                <span key={tab.sheetId} className="rounded-2xl bg-white/5 px-3 py-1 text-xs text-slate-300">
                  {tab.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
