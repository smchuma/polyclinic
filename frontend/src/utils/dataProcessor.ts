import type { DashboardData, MonthlyMetric, DiagnosisEntry, ServiceEntry, DemographicEntry, PaymentEntry, RawRecord } from '../types';
import { SAMPLE_DASHBOARD_DATA } from '../data/sampleData';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function num(val: unknown): number {
  if (val === null || val === undefined || val === '') return 0;
  return parseFloat(String(val).replace(/[^0-9.-]/g, '')) || 0;
}

function parseDate(val: unknown): Date | null {
  if (!val) return null;
  const d = new Date(String(val));
  return isNaN(d.getTime()) ? null : d;
}

function isNewPatient(val: unknown): boolean {
  if (!val) return false;
  const s = String(val).toLowerCase().trim();
  return s === 'y' || s === 'yes' || s === '1' || s === 'true' || s === 'new';
}

function pct(part: number, total: number): number {
  return total === 0 ? 0 : Math.round((part / total) * 1000) / 10;
}

export function processRawData(records: RawRecord[]): DashboardData {
  if (!records.length) {
    return SAMPLE_DASHBOARD_DATA;
  }

  const monthlyMap: Record<string, MonthlyMetric> = {};
  const diagMap: Record<string, number> = {};
  const serviceMap: Record<string, { count: number; revenue: number }> = {};
  const ageMap: Record<string, number> = { '0–17': 0, '18–35': 0, '36–50': 0, '51–65': 0, '65+': 0 };
  const genderMap: Record<string, number> = {};
  const payMap: Record<string, { count: number; amount: number }> = {};

  let totalRevenue = 0;
  let totalExpenses = 0;
  let totalNewPatients = 0;
  const patientSet = new Set<string>();

  MONTHS.forEach(m => {
    monthlyMap[m] = { month: m, revenue: 0, expenses: 0, profit: 0, patients: 0, newPatients: 0, returningPatients: 0 };
  });

  records.forEach(r => {
    const date = parseDate(r.date);
    const monthKey = date ? MONTHS[date.getMonth()] : null;
    const revenue = num(r.revenue ?? r.amount);
    const expenses = num(r.expenses ?? r.expense);
    const pid = String(r.patient_id ?? r.patient_name ?? Math.random());
    const isNew = isNewPatient(r.is_new_patient);
    const diagnosis = String(r.diagnosis ?? r.condition ?? '').trim();
    const service = String(r.service_type ?? r.service ?? r.department ?? '').trim();
    const payment = String(r.payment_type ?? r.payment_method ?? r.payment ?? '').trim();
    const age = num(r.age);
    const gender = String(r.gender ?? '').trim();

    totalRevenue += revenue;
    totalExpenses += expenses;
    if (isNew) totalNewPatients++;

    if (!patientSet.has(pid)) patientSet.add(pid);

    if (monthKey) {
      monthlyMap[monthKey].revenue += revenue;
      monthlyMap[monthKey].expenses += expenses;
      monthlyMap[monthKey].patients++;
      if (isNew) monthlyMap[monthKey].newPatients++;
      else monthlyMap[monthKey].returningPatients++;
    }

    if (diagnosis) diagMap[diagnosis] = (diagMap[diagnosis] || 0) + 1;

    if (service) {
      if (!serviceMap[service]) serviceMap[service] = { count: 0, revenue: 0 };
      serviceMap[service].count++;
      serviceMap[service].revenue += revenue;
    }

    if (age > 0) {
      if (age < 18) ageMap['0–17']++;
      else if (age < 36) ageMap['18–35']++;
      else if (age < 51) ageMap['36–50']++;
      else if (age < 66) ageMap['51–65']++;
      else ageMap['65+']++;
    }

    if (gender) genderMap[gender] = (genderMap[gender] || 0) + 1;

    if (payment) {
      if (!payMap[payment]) payMap[payment] = { count: 0, amount: 0 };
      payMap[payment].count++;
      payMap[payment].amount += revenue;
    }
  });

  const monthly = MONTHS.map(m => ({
    ...monthlyMap[m],
    profit: monthlyMap[m].revenue - monthlyMap[m].expenses,
  }));

  const totalPatients = patientSet.size || records.length;
  const netProfit = totalRevenue - totalExpenses;

  const diagnoses: DiagnosisEntry[] = Object.entries(diagMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([name, count]) => ({ name, count, percentage: pct(count, records.length) }));

  const services: ServiceEntry[] = Object.entries(serviceMap)
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, 8)
    .map(([name, v]) => ({ name, ...v, percentage: pct(v.count, records.length) }));

  const totalAgeCount = Object.values(ageMap).reduce((a, b) => a + b, 0);
  const ageGroups: DemographicEntry[] = Object.entries(ageMap)
    .filter(([, c]) => c > 0)
    .map(([label, count]) => ({ label, count, percentage: pct(count, totalAgeCount) }));

  const totalGender = Object.values(genderMap).reduce((a, b) => a + b, 0);
  const genderBreakdown: DemographicEntry[] = Object.entries(genderMap)
    .map(([label, count]) => ({ label, count, percentage: pct(count, totalGender) }));

  const totalPayCount = Object.values(payMap).reduce((a, b) => a + b.count, 0);
  const paymentMethods: PaymentEntry[] = Object.entries(payMap)
    .map(([method, v]) => ({ method, ...v, percentage: pct(v.count, totalPayCount) }));

  const prevRevenue = monthly.slice(0, 6).reduce((a, m) => a + m.revenue, 0);
  const currRevenue = monthly.slice(6).reduce((a, m) => a + m.revenue, 0);
  const revenueChange = prevRevenue === 0 ? 0 : Math.round(((currRevenue - prevRevenue) / prevRevenue) * 1000) / 10;

  return {
    summary: {
      totalRevenue,
      totalExpenses,
      netProfit,
      totalPatients,
      newPatients: totalNewPatients,
      avgRevenuePerPatient: totalPatients === 0 ? 0 : Math.round(totalRevenue / totalPatients * 100) / 100,
      profitMargin: totalRevenue === 0 ? 0 : Math.round((netProfit / totalRevenue) * 1000) / 10,
      revenueChange,
      expensesChange: 0,
      patientsChange: 0,
      profitChange: 0,
    },
    monthly,
    diagnoses,
    services,
    ageGroups: ageGroups.length ? ageGroups : [{ label: 'Unknown', count: records.length, percentage: 100 }],
    genderBreakdown: genderBreakdown.length ? genderBreakdown : [{ label: 'Unknown', count: records.length, percentage: 100 }],
    paymentMethods: paymentMethods.length ? paymentMethods : [{ method: 'Unknown', count: records.length, amount: totalRevenue, percentage: 100 }],
    dataSource: 'uploaded',
    recordCount: records.length,
  };
}

export function formatCurrency(val: number): string {
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `$${(val / 1_000).toFixed(1)}K`;
  return `$${val.toFixed(0)}`;
}

export function formatNumber(val: number): string {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(1)}K`;
  return val.toLocaleString();
}
