import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel?: string;
  icon: LucideIcon;
  gradient: string;
  delay?: number;
}

export default function MetricCard({ title, value, change, changeLabel = 'vs last period', icon: Icon, gradient, delay = 0 }: MetricCardProps) {
  const isPositive = change >= 0;

  return (
    <div
      className="card p-6 animate-slide-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 mt-1 leading-none">{value}</h3>
        </div>
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${gradient}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
        isPositive
          ? 'bg-emerald-50 text-emerald-700'
          : 'bg-red-50 text-red-600'
      }`}>
        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {isPositive ? '+' : ''}{change.toFixed(1)}%
        <span className="font-normal text-opacity-75 hidden sm:inline">{changeLabel}</span>
      </div>
    </div>
  );
}
