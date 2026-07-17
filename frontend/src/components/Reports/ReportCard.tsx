import React, { useState } from 'react';
import { Download, FileText, FileSpreadsheet, Loader2 } from 'lucide-react';
import type { DashboardData } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import {
  generateRevenueOverviewPDF, generateExpensesOverviewPDF, generateProfitLossPDF,
  generateServiceUtilizationPDF, generatePatientVolumePDF, generateDiagnosisPDF,
  generateCompliancePDF, generateNewClientSurveyPDF, generateExcelReport
} from '../../utils/reportGenerator';

interface ReportCardProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  data: DashboardData;
}

const pdfGenerators: Record<string, (data: DashboardData, clinic: string) => void> = {
  revenue: generateRevenueOverviewPDF,
  expenses: generateExpensesOverviewPDF,
  pnl: generateProfitLossPDF,
  compliance: generateCompliancePDF,
  service: generateServiceUtilizationPDF,
  patient: generatePatientVolumePDF,
  diagnosis: generateDiagnosisPDF,
  newclient: generateNewClientSurveyPDF,
};

export default function ReportCard({ id, title, description, icon, gradient, data }: ReportCardProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState<'pdf' | 'excel' | null>(null);

  const handleDownload = async (format: 'pdf' | 'excel') => {
    setLoading(format);
    await new Promise(r => setTimeout(r, 300));
    try {
      const clinic = user?.clinic || 'PolyCare Medical Center';
      if (format === 'pdf') {
        const gen = pdfGenerators[id];
        if (gen) gen(data, clinic);
      } else {
        generateExcelReport(data, title);
      }
    } catch (e) {
      console.error('Report generation failed:', e);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="card overflow-hidden group hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5">
      {/* Gradient header */}
      <div className={`${gradient} p-5 relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-20 translate-x-6 -translate-y-6"
          style={{ background: 'rgba(255,255,255,0.3)' }} />
        <div className="absolute bottom-0 left-0 w-16 h-16 rounded-full opacity-10 -translate-x-4 translate-y-4"
          style={{ background: 'rgba(255,255,255,0.5)' }} />
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white backdrop-blur-sm">
            {icon}
          </div>
          <h3 className="text-white font-bold text-sm leading-tight">{title}</h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-slate-500 text-xs leading-relaxed mb-4">{description}</p>

        <div className="flex gap-2">
          <button
            onClick={() => handleDownload('pdf')}
            disabled={loading !== null}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}
          >
            {loading === 'pdf' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileText className="w-3.5 h-3.5" />
            )}
            PDF
          </button>
          <button
            onClick={() => handleDownload('excel')}
            disabled={loading !== null}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 transition-all duration-200 hover:bg-emerald-100 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading === 'excel' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileSpreadsheet className="w-3.5 h-3.5" />
            )}
            Excel
          </button>
        </div>
      </div>
    </div>
  );
}
