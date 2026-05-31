'use client';

import { useState } from 'react';
import * as XLSX from 'xlsx';

export function ExcelImport() {
  const [filename, setFilename] = useState('No file selected');
  const [preview, setPreview] = useState<any[]>([]);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFilename(file.name);

    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data, { type: 'array' });
    const sheetNames = workbook.SheetNames;
    const firstSheet = workbook.Sheets[sheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
    setPreview(rows.slice(0, 15).map((row) => row));
  };

  return (
    <section className="card-glass p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Excel import</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Backup & preview</h2>
        </div>
        <span className="rounded-2xl bg-white/5 px-4 py-2 text-sm text-slate-300">Import tool only</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="cursor-pointer rounded-3xl border border-white/10 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/15">
          Upload spreadsheet
          <input type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleUpload} />
        </label>
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-300">{filename}</div>
      </div>

      {preview.length > 0 ? (
        <div className="mt-5 overflow-x-auto rounded-3xl border border-white/10 bg-slate-900/80 p-4">
          <table className="min-w-full border-separate border-spacing-0 text-left text-sm text-slate-200">
            <tbody>
              {preview.map((row, rowIndex) => (
                <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-white/2' : ''}>
                  {row.map((cell: any, cellIndex: number) => (
                    <td key={cellIndex} className="whitespace-nowrap px-3 py-2 border-b border-white/5">{String(cell || '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-5 text-sm text-slate-400">Preview data after upload. Use this as a backup source only.</p>
      )}
    </section>
  );
}
