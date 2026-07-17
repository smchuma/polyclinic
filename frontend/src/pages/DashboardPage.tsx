import React, { useEffect } from 'react';
import { DollarSign, Users, CreditCard, TrendingUp, AlertCircle } from 'lucide-react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Layout/Header';
import MetricCard from '../components/Dashboard/MetricCard';
import RevenueExpenseChart from '../components/Dashboard/RevenueExpenseChart';
import PatientVolumeChart from '../components/Dashboard/PatientVolumeChart';
import DiagnosisChart from '../components/Dashboard/DiagnosisChart';
import ServicePieChart from '../components/Dashboard/ServicePieChart';
import { formatCurrency, formatNumber } from '../utils/dataProcessor';

function PaymentMethodBar({ data }: { data: { method: string; amount: number; percentage: number }[] }) {
  const COLORS = ['#4f46e5', '#059669', '#d97706'];
  return (
    <div className="card p-6">
      <h3 className="text-base font-bold text-slate-900 mb-1">Payment Methods</h3>
      <p className="text-slate-500 text-xs mb-5">Revenue by payment type</p>
      <div className="space-y-4">
        {data.map((p, i) => (
          <div key={p.method}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="text-sm text-slate-700 font-medium">{p.method}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-slate-900">{formatCurrency(p.amount)}</span>
                <span className="text-xs text-slate-400 ml-1.5">{p.percentage.toFixed(1)}%</span>
              </div>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${p.percentage}%`, background: COLORS[i % COLORS.length] }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgeGenderCard({ ageGroups, genderBreakdown }: { ageGroups: any[]; genderBreakdown: any[] }) {
  const COLORS = ['#4f46e5', '#7c3aed', '#0891b2', '#059669', '#d97706'];
  const GENDER_COLORS: Record<string, string> = { Female: '#db2777', Male: '#2563eb', Other: '#65a30d' };
  return (
    <div className="card p-6">
      <h3 className="text-base font-bold text-slate-900 mb-1">Patient Demographics</h3>
      <p className="text-slate-500 text-xs mb-5">Age & gender distribution</p>
      <div className="mb-5">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Age Groups</p>
        <div className="space-y-2">
          {ageGroups.map((g, i) => (
            <div key={g.label} className="flex items-center gap-2">
              <span className="text-xs text-slate-600 w-12 flex-shrink-0">{g.label}</span>
              <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${g.percentage}%`, background: COLORS[i % COLORS.length] }} />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-8 text-right">{g.percentage.toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Gender</p>
        <div className="flex gap-3">
          {genderBreakdown.map(g => (
            <div key={g.label} className="flex-1 rounded-xl p-3 text-center" style={{ background: `${GENDER_COLORS[g.label] || '#6366f1'}15` }}>
              <div className="text-xl font-black" style={{ color: GENDER_COLORS[g.label] || '#6366f1' }}>{g.percentage.toFixed(0)}%</div>
              <div className="text-slate-600 text-xs mt-0.5">{g.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { dashboardData, uploadStatus, refreshData } = useData();
  const { user } = useAuth();
  const { summary, monthly, diagnoses, services, paymentMethods, ageGroups, genderBreakdown } = dashboardData;

  useEffect(() => { refreshData(); }, [refreshData]);

  const metrics = [
    { title: 'Total Revenue',   value: formatCurrency(summary.totalRevenue),   change: summary.revenueChange,  icon: DollarSign,  gradient: 'gradient-blue',   delay: 0   },
    { title: 'Total Patients',  value: formatNumber(summary.totalPatients),     change: summary.patientsChange, icon: Users,       gradient: 'gradient-green',  delay: 80  },
    { title: 'Total Expenses',  value: formatCurrency(summary.totalExpenses),   change: summary.expensesChange, icon: CreditCard,  gradient: 'gradient-orange', delay: 160 },
    { title: 'Net Profit',      value: formatCurrency(summary.netProfit),       change: summary.profitChange,   icon: TrendingUp,  gradient: 'gradient-purple', delay: 240 },
  ];

  return (
    <div>
      <Header
        title="Clinical Dashboard"
        subtitle={`${user?.clinic} · ${dashboardData.dataSource === 'uploaded' ? `${dashboardData.recordCount.toLocaleString()} records` : 'Sample data — upload your own'}`}
      />

      <div className="p-8 space-y-6">
        {/* Sample data banner */}
        {dashboardData.dataSource === 'sample' && (
          <div className="flex items-start gap-3 p-4 rounded-2xl border border-amber-200 bg-amber-50">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-amber-800 font-semibold text-sm">Showing sample data</p>
              <p className="text-amber-700 text-xs mt-0.5">
                Upload your clinic data from the{' '}
                <a href="/upload" className="underline font-medium">Upload Data</a> page to see real insights.
              </p>
            </div>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {metrics.map(m => (
            <MetricCard key={m.title} {...m} />
          ))}
        </div>

        {/* Additional KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'New Patients',          value: formatNumber(summary.newPatients),                 color: 'text-indigo-600', bg: 'bg-indigo-50' },
            { label: 'Avg Rev / Patient',     value: `$${summary.avgRevenuePerPatient.toFixed(0)}`,     color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Profit Margin',         value: `${summary.profitMargin.toFixed(1)}%`,             color: 'text-violet-600', bg: 'bg-violet-50' },
            { label: 'Returning Patients',    value: formatNumber(summary.totalPatients - summary.newPatients), color: 'text-cyan-600', bg: 'bg-cyan-50' },
          ].map(s => (
            <div key={s.label} className={`card p-4 flex items-center gap-3 ${s.bg}`}>
              <div>
                <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                <p className={`text-xl font-black mt-0.5 ${s.color}`}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <RevenueExpenseChart data={monthly} />
          </div>
          <ServicePieChart data={services} />
        </div>

        {/* Second charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <PatientVolumeChart data={monthly} />
          <DiagnosisChart data={diagnoses} />
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <PaymentMethodBar data={paymentMethods} />
          <AgeGenderCard ageGroups={ageGroups} genderBreakdown={genderBreakdown} />
        </div>
      </div>
    </div>
  );
}
