'use client';

import { motion } from 'framer-motion';
import { GoogleAuthButton } from '@/components/GoogleAuthButton';
import type { Spreadsheet } from '@/lib/types';

interface GoogleSheetsSyncProps {
  sheets: Spreadsheet[];
  gasUrl?: string;
  signedIn: boolean;
}

export function GoogleSheetsSync({ sheets, gasUrl, signedIn }: GoogleSheetsSyncProps) {
  const connected = Boolean(gasUrl);

  return (
    <section className="card-glass p-6">
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Google Sheets sync</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Sheet architecture</h2>
        </div>
        <div className="flex flex-col items-start gap-3 sm:items-end">
          <span className={`rounded-2xl px-4 py-2 text-sm ${connected ? 'bg-emerald-500/10 text-emerald-200' : 'bg-rose-500/10 text-rose-200'}`}>
            {connected ? 'Sync endpoint configured' : 'Sync endpoint not configured'}
          </span>
          <GoogleAuthButton />
        </div>
      </div>

      <p className="text-sm text-slate-400">
        Dashboard communicates with Google Sheets through a Google Apps Script API layer. Employees do not edit sheets directly.
      </p>
      {signedIn ? (
        <p className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-sm text-emerald-200">
          Logged in to Google. Connect your Sheets web app URL to enable live sync.
        </p>
      ) : (
        <p className="mt-4 rounded-2xl border border-slate-500/20 bg-slate-900/80 p-3 text-sm text-slate-300">
          Sign in with Google to authorize a Google Sheets connection before going live.
        </p>
      )}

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
