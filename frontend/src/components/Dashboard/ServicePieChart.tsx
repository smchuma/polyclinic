import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { ServiceEntry } from '../../types';

interface Props {
  data: ServiceEntry[];
}

const COLORS = ['#4f46e5','#7c3aed','#0891b2','#059669','#d97706','#dc2626','#db2777','#65a30d'];

const CustomTooltip = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-xl">
      <p className="text-white text-sm font-semibold">{d.name}</p>
      <p className="text-slate-300 text-xs mt-1">
        Patients: <span className="text-white font-medium">{d.payload.count.toLocaleString()}</span>
      </p>
      <p className="text-slate-300 text-xs">
        Revenue: <span className="text-indigo-400 font-medium">${d.payload.revenue.toLocaleString()}</span>
      </p>
      <p className="text-slate-300 text-xs">
        Share: <span className="text-emerald-400 font-medium">{d.payload.percentage.toFixed(1)}%</span>
      </p>
    </div>
  );
};

const CustomLegend = ({ data }: { data: ServiceEntry[] }) => (
  <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
    {data.slice(0, 8).map((s, i) => (
      <div key={s.name} className="flex items-center gap-1.5 min-w-0">
        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
        <span className="text-xs text-slate-600 truncate">{s.name}</span>
        <span className="text-xs font-semibold text-slate-800 flex-shrink-0 ml-auto">{s.percentage.toFixed(0)}%</span>
      </div>
    ))}
  </div>
);

export default function ServicePieChart({ data }: Props) {
  const top = data.slice(0, 8);

  return (
    <div className="card p-6">
      <div className="mb-4">
        <h3 className="text-base font-bold text-slate-900">Service Breakdown</h3>
        <p className="text-slate-500 text-xs mt-0.5">Patient distribution by service</p>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={top}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={88}
            paddingAngle={2}
            dataKey="count"
            nameKey="name"
          >
            {top.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <CustomLegend data={top} />
    </div>
  );
}
