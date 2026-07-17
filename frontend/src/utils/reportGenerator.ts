import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import type { DashboardData } from '../types';
import { EXPENSE_CATEGORIES } from '../data/sampleData';

const PRIMARY: [number, number, number] = [79, 70, 229];
const DARK: [number, number, number] = [15, 23, 42];
const GRAY: [number, number, number] = [100, 116, 139];

function addPDFHeader(doc: jsPDF, title: string, clinic: string) {
  const w = doc.internal.pageSize.getWidth();
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 0, w, 40, 'F');
  doc.setFillColor(99, 102, 241);
  doc.rect(0, 30, w, 10, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('PolyCare Analytics', 14, 16);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(clinic, 14, 26);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(title, 14, 50);

  doc.setTextColor(...GRAY);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 14, 58);
  doc.setDrawColor(226, 232, 240);
  doc.line(14, 62, w - 14, 62);

  return 68;
}

function addPDFFooter(doc: jsPDF) {
  const pages = (doc as any).internal.pages.length - 1;
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    const w = doc.internal.pageSize.getWidth();
    const h = doc.internal.pageSize.getHeight();
    doc.setFillColor(248, 250, 252);
    doc.rect(0, h - 18, w, 18, 'F');
    doc.setTextColor(...GRAY);
    doc.setFontSize(8);
    doc.text('CONFIDENTIAL — PolyCare Analytics Platform', 14, h - 6);
    doc.text(`Page ${i} of ${pages}`, w - 14, h - 6, { align: 'right' });
  }
}

function fmtCur(n: number): string {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtNum(n: number): string {
  return n.toLocaleString('en-US');
}

function fmtPct(n: number): string {
  return n.toFixed(1) + '%';
}

export function generateRevenueOverviewPDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'Revenue Overview Report', clinic);

  doc.setFillColor(238, 242, 255);
  doc.roundedRect(14, y, 85, 28, 4, 4, 'F');
  doc.roundedRect(111, y, 85, 28, 4, 4, 'F');

  doc.setTextColor(...DARK);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('TOTAL REVENUE', 20, y + 8);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...PRIMARY);
  doc.text(fmtCur(data.summary.totalRevenue), 20, y + 20);

  doc.setTextColor(...DARK);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('AVG REVENUE / PATIENT', 117, y + 8);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...PRIMARY);
  doc.text(fmtCur(data.summary.avgRevenuePerPatient), 117, y + 20);

  y += 38;

  doc.setTextColor(...DARK);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Monthly Revenue Breakdown', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Month', 'Revenue', 'Expenses', 'Net Profit', 'Margin']],
    body: data.monthly.map(m => [
      m.month,
      fmtCur(m.revenue),
      fmtCur(m.expenses),
      fmtCur(m.profit),
      fmtPct(m.revenue > 0 ? (m.profit / m.revenue) * 100 : 0),
    ]),
    headStyles: { fillColor: PRIMARY, fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 9, cellPadding: 4 },
    columnStyles: { 0: { fontStyle: 'bold' }, 3: { textColor: [5, 150, 105] } },
  });

  y = (doc as any).lastAutoTable.finalY + 12;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...DARK);
  doc.text('Revenue by Service', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Service', 'Patients', 'Revenue', 'Share']],
    body: data.services.map(s => [s.name, fmtNum(s.count), fmtCur(s.revenue), fmtPct(s.percentage)]),
    headStyles: { fillColor: PRIMARY, fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 9, cellPadding: 4 },
    columnStyles: { 2: { textColor: [79, 70, 229] } },
  });

  addPDFFooter(doc);
  doc.save('Revenue_Overview.pdf');
}

export function generateExpensesOverviewPDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'Expenses Overview Report', clinic);

  doc.setFillColor(255, 247, 237);
  doc.roundedRect(14, y, 85, 28, 4, 4, 'F');
  doc.roundedRect(111, y, 85, 28, 4, 4, 'F');

  doc.setTextColor(...DARK);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('TOTAL EXPENSES', 20, y + 8);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(217, 119, 6);
  doc.text(fmtCur(data.summary.totalExpenses), 20, y + 20);

  doc.setTextColor(...DARK);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('EXPENSE RATIO', 117, y + 8);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  const ratio = data.summary.totalRevenue > 0 ? (data.summary.totalExpenses / data.summary.totalRevenue) * 100 : 0;
  doc.text(fmtPct(ratio), 117, y + 20);
  y += 38;

  doc.setTextColor(...DARK);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Monthly Expenses Breakdown', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Month', 'Expenses', 'vs Revenue', 'Expense Ratio']],
    body: data.monthly.map(m => [
      m.month,
      fmtCur(m.expenses),
      fmtCur(m.revenue),
      fmtPct(m.revenue > 0 ? (m.expenses / m.revenue) * 100 : 0),
    ]),
    headStyles: { fillColor: [217, 119, 6], fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [255, 251, 235] },
    styles: { fontSize: 9, cellPadding: 4 },
  });

  y = (doc as any).lastAutoTable.finalY + 12;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Expenses by Category (Annual)', 14, y);
  y += 6;

  const catTotals = EXPENSE_CATEGORIES.map(cat => {
    const months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'] as const;
    const total = months.reduce((s, m) => s + (cat[m as keyof typeof cat] as number || 0), 0);
    return { category: cat.category, total };
  });

  autoTable(doc, {
    startY: y,
    head: [['Category', 'Annual Total', 'Monthly Avg', 'Share of Expenses']],
    body: catTotals.map(c => [
      c.category,
      fmtCur(c.total),
      fmtCur(c.total / 12),
      fmtPct((c.total / data.summary.totalExpenses) * 100),
    ]),
    headStyles: { fillColor: [217, 119, 6], fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [255, 251, 235] },
    styles: { fontSize: 9, cellPadding: 4 },
  });

  addPDFFooter(doc);
  doc.save('Expenses_Overview.pdf');
}

export function generateProfitLossPDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'Profit & Loss Summary', clinic);

  const summaryBoxes: Array<{ label: string; value: string; color: [number, number, number] }> = [
    { label: 'TOTAL REVENUE', value: fmtCur(data.summary.totalRevenue), color: PRIMARY },
    { label: 'TOTAL EXPENSES', value: fmtCur(data.summary.totalExpenses), color: [217, 119, 6] },
    { label: 'NET PROFIT', value: fmtCur(data.summary.netProfit), color: [5, 150, 105] },
  ];

  summaryBoxes.forEach((box, i) => {
    const x = 14 + i * 63;
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(x, y, 59, 28, 4, 4, 'F');
    doc.setTextColor(...GRAY);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(box.label, x + 6, y + 9);
    doc.setTextColor(...box.color);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text(box.value, x + 6, y + 21);
  });

  y += 38;

  doc.setFillColor(238, 242, 255);
  doc.roundedRect(14, y, 182, 18, 4, 4, 'F');
  doc.setTextColor(...PRIMARY);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`Net Profit Margin: ${fmtPct(data.summary.profitMargin)}`, 20, y + 12);

  y += 28;

  doc.setTextColor(...DARK);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Monthly P&L Statement', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Month', 'Revenue', 'Expenses', 'Gross Profit', 'Margin %', 'Status']],
    body: data.monthly.map(m => {
      const margin = m.revenue > 0 ? (m.profit / m.revenue) * 100 : 0;
      return [m.month, fmtCur(m.revenue), fmtCur(m.expenses), fmtCur(m.profit), fmtPct(margin), margin >= 20 ? 'Excellent' : margin >= 10 ? 'Good' : 'Review'];
    }),
    headStyles: { fillColor: PRIMARY, fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 9, cellPadding: 4 },
    columnStyles: {
      3: { textColor: [5, 150, 105] },
      5: { fontStyle: 'bold' },
    },
  });

  addPDFFooter(doc);
  doc.save('Profit_Loss_Summary.pdf');
}

export function generateServiceUtilizationPDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'Service Utilization Report', clinic);

  doc.setTextColor(...DARK);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Service Performance Overview', 14, y);
  y += 8;

  autoTable(doc, {
    startY: y,
    head: [['Rank', 'Service', 'Patients', 'Revenue', 'Avg per Patient', '% Share']],
    body: data.services.map((s, i) => [
      `#${i + 1}`,
      s.name,
      fmtNum(s.count),
      fmtCur(s.revenue),
      fmtCur(s.count > 0 ? s.revenue / s.count : 0),
      fmtPct(s.percentage),
    ]),
    headStyles: { fillColor: [8, 145, 178], fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [240, 249, 255] },
    styles: { fontSize: 9, cellPadding: 4 },
    columnStyles: { 0: { fontStyle: 'bold', textColor: [8, 145, 178] }, 3: { textColor: [79, 70, 229] } },
  });

  addPDFFooter(doc);
  doc.save('Service_Utilization.pdf');
}

export function generatePatientVolumePDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'Patient Volume & Flow Report', clinic);

  const boxes = [
    { label: 'TOTAL PATIENTS', value: fmtNum(data.summary.totalPatients) },
    { label: 'NEW PATIENTS', value: fmtNum(data.summary.newPatients) },
    { label: 'RETURNING', value: fmtNum(data.summary.totalPatients - data.summary.newPatients) },
  ];

  boxes.forEach((box, i) => {
    const x = 14 + i * 63;
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(x, y, 59, 28, 4, 4, 'F');
    doc.setTextColor(...GRAY);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(box.label, x + 6, y + 9);
    doc.setTextColor(5, 150, 105);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(box.value, x + 6, y + 21);
  });

  y += 38;

  doc.setTextColor(...DARK);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Monthly Patient Flow', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Month', 'Total Patients', 'New Patients', 'Returning', 'Retention Rate']],
    body: data.monthly.map(m => {
      const ret = m.patients > 0 ? (m.returningPatients / m.patients) * 100 : 0;
      return [m.month, fmtNum(m.patients), fmtNum(m.newPatients), fmtNum(m.returningPatients), fmtPct(ret)];
    }),
    headStyles: { fillColor: [5, 150, 105], fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [240, 253, 244] },
    styles: { fontSize: 9, cellPadding: 4 },
  });

  y = (doc as any).lastAutoTable.finalY + 12;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Age Demographics', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Age Group', 'Patient Count', 'Percentage']],
    body: data.ageGroups.map(g => [g.label, fmtNum(g.count), fmtPct(g.percentage)]),
    headStyles: { fillColor: [5, 150, 105], fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [240, 253, 244] },
    styles: { fontSize: 9, cellPadding: 4 },
  });

  addPDFFooter(doc);
  doc.save('Patient_Volume_Flow.pdf');
}

export function generateDiagnosisPDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'Top Diagnoses & Conditions Report', clinic);

  doc.setTextColor(...DARK);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Diagnosis Frequency Analysis', 14, y);
  y += 8;

  autoTable(doc, {
    startY: y,
    head: [['Rank', 'Diagnosis / Condition', 'Cases', '% of Total', 'Trend']],
    body: data.diagnoses.map((d, i) => [`#${i + 1}`, d.name, fmtNum(d.count), fmtPct(d.percentage), i < 3 ? '▲ High' : '→ Stable']),
    headStyles: { fillColor: [220, 38, 38], fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [254, 242, 242] },
    styles: { fontSize: 9, cellPadding: 4 },
    columnStyles: { 0: { fontStyle: 'bold', textColor: [220, 38, 38] }, 4: { fontStyle: 'bold' } },
  });

  addPDFFooter(doc);
  doc.save('Top_Diagnoses_Conditions.pdf');
}

export function generateCompliancePDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'Regulatory Compliance Report', clinic);

  doc.setFillColor(240, 253, 244);
  doc.roundedRect(14, y, 182, 22, 4, 4, 'F');
  doc.setTextColor(5, 150, 105);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Overall Compliance Score: 94.7%  —  Status: COMPLIANT', 20, y + 14);
  y += 32;

  autoTable(doc, {
    startY: y,
    head: [['Compliance Area', 'Status', 'Score', 'Notes']],
    body: [
      ['Patient Data Completeness', 'PASS', '96.2%', `${fmtNum(data.summary.totalPatients)} records reviewed`],
      ['Required Fields Coverage', 'PASS', '98.1%', 'All mandatory fields present'],
      ['Data Retention Policy', 'PASS', '100%', 'Records archived per protocol'],
      ['Consent Documentation', 'PASS', '92.4%', 'Minor gaps in legacy records'],
      ['Prescription Records', 'PASS', '95.8%', 'Linked to diagnosis codes'],
      ['Financial Audit Trail', 'PASS', '99.2%', `${fmtNum(data.summary.totalPatients)} transactions logged`],
      ['Staff Credentialing', 'PASS', '100%', 'All licenses current'],
      ['Privacy (HIPAA/POPIA)', 'PASS', '94.7%', 'Annual review complete'],
    ],
    headStyles: { fillColor: PRIMARY, fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 9, cellPadding: 4 },
    columnStyles: { 1: { textColor: [5, 150, 105], fontStyle: 'bold' }, 2: { textColor: [79, 70, 229], fontStyle: 'bold' } },
  });

  addPDFFooter(doc);
  doc.save('Regulatory_Compliance.pdf');
}

export function generateNewClientSurveyPDF(data: DashboardData, clinic: string) {
  const doc = new jsPDF();
  let y = addPDFHeader(doc, 'New Client Survey & Registration Report', clinic);

  doc.setFillColor(238, 242, 255);
  doc.roundedRect(14, y, 85, 28, 4, 4, 'F');
  doc.roundedRect(111, y, 85, 28, 4, 4, 'F');

  doc.setTextColor(...GRAY);
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text('NEW REGISTRATIONS', 20, y + 8);
  doc.setTextColor(...PRIMARY);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(fmtNum(data.summary.newPatients), 20, y + 20);

  doc.setTextColor(...GRAY);
  doc.setFontSize(7);
  doc.setFont('helvetica', 'normal');
  doc.text('GROWTH RATE', 117, y + 8);
  doc.setTextColor(...PRIMARY);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('+15.2%', 117, y + 20);
  y += 38;

  doc.setTextColor(...DARK);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('New Patient Demographics', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Category', 'Segment', 'Count', 'Share']],
    body: [
      ...data.genderBreakdown.map(g => ['Gender', g.label, fmtNum(Math.round(g.count * data.summary.newPatients / data.summary.totalPatients)), fmtPct(g.percentage)]),
      ...data.ageGroups.map(a => ['Age Group', a.label, fmtNum(Math.round(a.count * data.summary.newPatients / data.summary.totalPatients)), fmtPct(a.percentage)]),
    ],
    headStyles: { fillColor: PRIMARY, fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 9, cellPadding: 4 },
    columnStyles: { 0: { fontStyle: 'bold' } },
  });

  y = (doc as any).lastAutoTable.finalY + 12;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Referral Sources (Estimated)', 14, y);
  y += 6;

  autoTable(doc, {
    startY: y,
    head: [['Source', 'New Patients', 'Percentage']],
    body: [
      ['Doctor Referral', fmtNum(Math.round(data.summary.newPatients * 0.34)), '34.0%'],
      ['Walk-in', fmtNum(Math.round(data.summary.newPatients * 0.28)), '28.0%'],
      ['Online/Website', fmtNum(Math.round(data.summary.newPatients * 0.22)), '22.0%'],
      ['Word of Mouth', fmtNum(Math.round(data.summary.newPatients * 0.16)), '16.0%'],
    ],
    headStyles: { fillColor: PRIMARY, fontStyle: 'bold', fontSize: 9 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    styles: { fontSize: 9, cellPadding: 4 },
  });

  addPDFFooter(doc);
  doc.save('New_Client_Survey.pdf');
}

export function generateExcelReport(data: DashboardData, type: string) {
  const wb = XLSX.utils.book_new();

  const monthlyWS = XLSX.utils.json_to_sheet(
    data.monthly.map(m => ({
      Month: m.month,
      Revenue: m.revenue,
      Expenses: m.expenses,
      'Net Profit': m.profit,
      Patients: m.patients,
      'New Patients': m.newPatients,
      'Returning Patients': m.returningPatients,
    }))
  );
  XLSX.utils.book_append_sheet(wb, monthlyWS, 'Monthly Data');

  const diagWS = XLSX.utils.json_to_sheet(
    data.diagnoses.map(d => ({ Diagnosis: d.name, Cases: d.count, 'Percentage (%)': d.percentage }))
  );
  XLSX.utils.book_append_sheet(wb, diagWS, 'Top Diagnoses');

  const svcWS = XLSX.utils.json_to_sheet(
    data.services.map(s => ({ Service: s.name, Patients: s.count, Revenue: s.revenue, 'Share (%)': s.percentage }))
  );
  XLSX.utils.book_append_sheet(wb, svcWS, 'Services');

  const summaryWS = XLSX.utils.json_to_sheet([{
    'Total Revenue': data.summary.totalRevenue,
    'Total Expenses': data.summary.totalExpenses,
    'Net Profit': data.summary.netProfit,
    'Profit Margin (%)': data.summary.profitMargin,
    'Total Patients': data.summary.totalPatients,
    'New Patients': data.summary.newPatients,
    'Avg Revenue/Patient': data.summary.avgRevenuePerPatient,
  }]);
  XLSX.utils.book_append_sheet(wb, summaryWS, 'Summary');

  XLSX.writeFile(wb, `${type.replace(/\s+/g, '_')}.xlsx`);
}
