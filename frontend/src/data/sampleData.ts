import type { DashboardData } from '../types';

export const SAMPLE_DASHBOARD_DATA: DashboardData = {
  summary: {
    totalRevenue: 1_247_850,
    totalExpenses: 842_300,
    netProfit: 405_550,
    totalPatients: 3_847,
    newPatients: 1_142,
    avgRevenuePerPatient: 324.4,
    profitMargin: 32.5,
    revenueChange: 12.4,
    expensesChange: 8.1,
    patientsChange: 15.2,
    profitChange: 21.3,
  },
  monthly: [
    { month: 'Jan', revenue: 82_400,  expenses: 58_100,  profit: 24_300,  patients: 268, newPatients: 72,  returningPatients: 196 },
    { month: 'Feb', revenue: 78_900,  expenses: 55_700,  profit: 23_200,  patients: 241, newPatients: 65,  returningPatients: 176 },
    { month: 'Mar', revenue: 94_200,  expenses: 63_800,  profit: 30_400,  patients: 302, newPatients: 88,  returningPatients: 214 },
    { month: 'Apr', revenue: 99_750,  expenses: 67_400,  profit: 32_350,  patients: 318, newPatients: 91,  returningPatients: 227 },
    { month: 'May', revenue: 108_300, expenses: 72_100,  profit: 36_200,  patients: 347, newPatients: 104, returningPatients: 243 },
    { month: 'Jun', revenue: 115_600, expenses: 78_900,  profit: 36_700,  patients: 378, newPatients: 112, returningPatients: 266 },
    { month: 'Jul', revenue: 103_200, expenses: 71_500,  profit: 31_700,  patients: 341, newPatients: 97,  returningPatients: 244 },
    { month: 'Aug', revenue: 97_800,  expenses: 68_300,  profit: 29_500,  patients: 312, newPatients: 89,  returningPatients: 223 },
    { month: 'Sep', revenue: 112_400, expenses: 75_200,  profit: 37_200,  patients: 364, newPatients: 108, returningPatients: 256 },
    { month: 'Oct', revenue: 121_900, expenses: 82_400,  profit: 39_500,  patients: 389, newPatients: 116, returningPatients: 273 },
    { month: 'Nov', revenue: 118_600, expenses: 79_800,  profit: 38_800,  patients: 376, newPatients: 110, returningPatients: 266 },
    { month: 'Dec', revenue: 114_800, expenses: 69_100,  profit: 45_700,  patients: 411, newPatients: 90,  returningPatients: 321 },
  ],
  diagnoses: [
    { name: 'Hypertension',              count: 624, percentage: 16.2 },
    { name: 'Type 2 Diabetes',           count: 512, percentage: 13.3 },
    { name: 'Upper Resp. Infection',     count: 489, percentage: 12.7 },
    { name: 'Lower Back Pain',           count: 378, percentage: 9.8  },
    { name: 'Anxiety / Depression',      count: 341, percentage: 8.9  },
    { name: 'Osteoarthritis',            count: 298, percentage: 7.7  },
    { name: 'Urinary Tract Infection',   count: 267, percentage: 6.9  },
    { name: 'Migraine',                  count: 234, percentage: 6.1  },
    { name: 'Asthma',                    count: 198, percentage: 5.1  },
    { name: 'Thyroid Disorder',          count: 187, percentage: 4.9  },
  ],
  services: [
    { name: 'General Consultation', count: 1421, revenue: 284_200,  percentage: 36.9 },
    { name: 'Cardiology',           count: 487,  revenue: 219_150,  percentage: 12.7 },
    { name: 'Pediatrics',           count: 612,  revenue: 152_940,  percentage: 15.9 },
    { name: 'Orthopedics',          count: 398,  revenue: 179_100,  percentage: 10.3 },
    { name: 'Dermatology',          count: 289,  revenue: 101_150,  percentage: 7.5  },
    { name: 'Ob / Gynecology',      count: 241,  revenue: 108_450,  percentage: 6.3  },
    { name: 'ENT',                  count: 198,  revenue: 69_300,   percentage: 5.1  },
    { name: 'Ophthalmology',        count: 201,  revenue: 90_450,   percentage: 5.2  },
  ],
  ageGroups: [
    { label: '0–17',  count: 498,  percentage: 12.9 },
    { label: '18–35', count: 812,  percentage: 21.1 },
    { label: '36–50', count: 1124, percentage: 29.2 },
    { label: '51–65', count: 897,  percentage: 23.3 },
    { label: '65+',   count: 516,  percentage: 13.4 },
  ],
  genderBreakdown: [
    { label: 'Female', count: 2148, percentage: 55.8 },
    { label: 'Male',   count: 1612, percentage: 41.9 },
    { label: 'Other',  count:  87,  percentage:  2.3 },
  ],
  paymentMethods: [
    { method: 'Insurance',    count: 1782, amount: 623_080, percentage: 46.3 },
    { method: 'Cash',         count: 1124, amount: 337_620, percentage: 29.2 },
    { method: 'Credit/Debit', count: 941,  amount: 287_150, percentage: 24.5 },
  ],
  dataSource: 'sample',
  recordCount: 3847,
};

export const CHART_COLORS = [
  '#4f46e5', '#7c3aed', '#0891b2', '#059669',
  '#d97706', '#dc2626', '#db2777', '#65a30d',
];

export const EXPENSE_CATEGORIES = [
  { category: 'Staff Salaries',        jan: 28400, feb: 27800, mar: 31200, apr: 33000, may: 35100, jun: 38400, jul: 34600, aug: 32800, sep: 36400, oct: 39200, nov: 37800, dec: 32400 },
  { category: 'Medical Supplies',      jan: 12100, feb: 11300, mar: 14200, apr: 14900, may: 16200, jun: 17800, jul: 15900, aug: 14700, sep: 16800, oct: 18100, nov: 17400, dec: 14200 },
  { category: 'Equipment & Maint.',    jan: 6200,  feb: 5800,  mar: 7100,  apr: 7400,  may: 8100,  jun: 8900,  jul: 7800,  aug: 7200,  sep: 8400,  oct: 9100,  nov: 8700,  dec: 7100  },
  { category: 'Utilities & Rent',      jan: 7800,  feb: 7600,  mar: 7800,  apr: 7900,  may: 8100,  jun: 8200,  jul: 8100,  aug: 8100,  sep: 8200,  oct: 8300,  nov: 8200,  dec: 8000  },
  { category: 'Administration',        jan: 3600,  feb: 3200,  mar: 3500,  apr: 4200,  may: 4600,  jun: 5600,  jul: 5200,  aug: 5500,  sep: 7200,  oct: 7700,  nov: 7700,  dec: 7400  },
];
