import React from 'react';
import type { DiagnosisEntry } from '../../types';

interface Props {
  data: DiagnosisEntry[];
}

const COLORS = ['#4f46e5','#7c3aed','#0891b2','#059669','#d97706','#dc2626','#db2777','#65a30d','#0284c7','#9333ea'];

export default function DiagnosisChart({ data }: Props) {
  const top = data.slice(0, 10);
  const maxCount = Math.max(...top.map(d => d.count), 1);

  return (
    <div className="card p-6">
      <div className="mb-5">
        <h3 className="text-base font-bold text-slate-900">Top Diagnoses</h3>
        <p className="text-slate-500 text-xs mt-0.5">Most frequent conditions</p>
      </div>
      <div className="space-y-3">
        {top.map((d, i) => (
          <div key={d.name}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-bold w-5 text-slate-400 flex-shrink-0">#{i + 1}</span>
                <span className="text-sm text-slate-700 truncate">{d.name}</span>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                <span className="text-sm font-semibold text-slate-900">{d.count.toLocaleString()}</span>
                <span className="text-xs text-slate-400 w-10 text-right">{d.percentage.toFixed(1)}%</span>
              </div>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(d.count / maxCount) * 100}%`,
                  background: COLORS[i % COLORS.length],
                  animationDelay: `${i * 50}ms`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
