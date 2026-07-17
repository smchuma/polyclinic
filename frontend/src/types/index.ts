export interface User {
  id: number;
  email: string;
  name: string;
  role: string;
  clinic: string;
  avatar: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface MonthlyMetric {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
  patients: number;
  newPatients: number;
  returningPatients: number;
}

export interface DiagnosisEntry {
  name: string;
  count: number;
  percentage: number;
}

export interface ServiceEntry {
  name: string;
  count: number;
  revenue: number;
  percentage: number;
}

export interface DemographicEntry {
  label: string;
  count: number;
  percentage: number;
}

export interface PaymentEntry {
  method: string;
  count: number;
  amount: number;
  percentage: number;
}

export interface DashboardData {
  summary: {
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    totalPatients: number;
    newPatients: number;
    avgRevenuePerPatient: number;
    profitMargin: number;
    revenueChange: number;
    expensesChange: number;
    patientsChange: number;
    profitChange: number;
  };
  monthly: MonthlyMetric[];
  diagnoses: DiagnosisEntry[];
  services: ServiceEntry[];
  ageGroups: DemographicEntry[];
  genderBreakdown: DemographicEntry[];
  paymentMethods: PaymentEntry[];
  dataSource: 'sample' | 'uploaded';
  recordCount: number;
}

export interface UploadStatus {
  hasData: boolean;
  filename: string | null;
  uploadedAt: string | null;
  rows: number;
}

export interface ReportType {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  gradient: string;
}

export interface RawRecord {
  date?: string;
  patient_id?: string | number;
  patient_name?: string;
  age?: number | string;
  gender?: string;
  diagnosis?: string;
  service_type?: string;
  service?: string;
  doctor?: string;
  revenue?: number | string;
  amount?: number | string;
  expenses?: number | string;
  expense?: number | string;
  payment_type?: string;
  payment_method?: string;
  is_new_patient?: string | number | boolean;
  [key: string]: unknown;
}
