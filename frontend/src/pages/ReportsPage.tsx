import React from 'react';
import {
  DollarSign, Receipt, BarChart2, ShieldCheck,
  Activity, Users, Stethoscope, UserPlus
} from 'lucide-react';
import { useData } from '../contexts/DataContext';
import Header from '../components/Layout/Header';
import ReportCard from '../components/Reports/ReportCard';

const REPORTS = [
  {
    id: 'revenue',
    title: 'Revenue Overview',
    description: 'Monthly revenue breakdown, revenue by service type, average revenue per patient, and year-on-year growth trends.',
    icon: <DollarSign className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-indigo-500 to-blue-600',
  },
  {
    id: 'expenses',
    title: 'Expenses Overview',
    description: 'Total expenses by category (salaries, supplies, equipment), monthly expense trends, and expense-to-revenue ratio.',
    icon: <Receipt className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-amber-500 to-orange-600',
  },
  {
    id: 'pnl',
    title: 'Profit & Loss Summary',
    description: 'Complete P&L statement with gross revenue, operating expenses, net profit, and profit margin analysis by month.',
    icon: <BarChart2 className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-emerald-500 to-teal-600',
  },
  {
    id: 'compliance',
    title: 'Regulatory Compliance',
    description: 'Data completeness audit, mandatory field coverage, HIPAA/POPIA compliance checklist, and staff credentialing status.',
    icon: <ShieldCheck className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-violet-500 to-purple-700',
  },
  {
    id: 'service',
    title: 'Service Utilization',
    description: 'Service frequency by type, revenue contribution per service, average patients per service, and utilization rates.',
    icon: <Activity className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-cyan-500 to-blue-600',
  },
  {
    id: 'patient',
    title: 'Patient Volume & Flow',
    description: 'Monthly patient counts, new vs returning ratio, retention rates, age demographics, and gender breakdown.',
    icon: <Users className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-rose-500 to-pink-700',
  },
  {
    id: 'diagnosis',
    title: 'Top Diagnoses / Conditions',
    description: 'Top 10 most frequent diagnoses, case frequency analysis, percentage share, and emerging health trends.',
    icon: <Stethoscope className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-red-500 to-rose-700',
  },
  {
    id: 'newclient',
    title: 'New Client Survey',
    description: 'New patient registration trends, referral source analysis, demographic profile of new clients, and monthly acquisition rate.',
    icon: <UserPlus className="w-5 h-5" />,
    gradient: 'bg-gradient-to-br from-sky-500 to-indigo-600',
  },
];

export default function ReportsPage() {
  const { dashboardData, uploadStatus } = useData();

  return (
    <div>
      <Header title="Reports" subtitle="Generate and download professional clinical reports" />

      <div className="p-8 space-y-6">
        {/* Info banner */}
        <div className="card p-5 border-indigo-100"
          style={{ background: 'linear-gradient(135deg,#eef2ff,#f5f3ff)' }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-bold text-indigo-900 text-sm">
                {uploadStatus.hasData ? `Reports based on: ${uploadStatus.filename}` : 'Reports using sample data'}
              </h3>
              <p className="text-indigo-600 text-xs mt-1">
                {uploadStatus.hasData
                  ? `${uploadStatus.rows.toLocaleString()} records · All reports reflect your uploaded data`
                  : 'Upload your clinic data for real reports. Sample data is being used for demonstration.'}
              </p>
            </div>
            <div className="flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold"
              style={{ background: uploadStatus.hasData ? '#dcfce7' : '#fef3c7', color: uploadStatus.hasData ? '#166534' : '#92400e' }}>
              {uploadStatus.hasData ? 'Live Data' : 'Sample Data'}
            </div>
          </div>
        </div>

        {/* Report grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">Available Reports</h2>
            <p className="text-slate-500 text-sm">{REPORTS.length} reports · PDF & Excel formats</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {REPORTS.map(report => (
              <ReportCard
                key={report.id}
                {...report}
                data={dashboardData}
              />
            ))}
          </div>
        </div>

        {/* Download all note */}
        <div className="card p-5 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-slate-900 text-sm">Need a custom report?</h3>
            <p className="text-slate-500 text-xs mt-0.5">All reports are based on your uploaded data. Upload a new file to refresh all reports instantly.</p>
          </div>
          <a href="/upload" className="btn-primary text-sm flex-shrink-0">
            Upload New Data
          </a>
        </div>
      </div>
    </div>
  );
}
