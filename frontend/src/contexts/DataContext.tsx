import React, { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';
import type { DashboardData, UploadStatus } from '../types';
import type { RawRecord } from '../types';
import { processRawData } from '../utils/dataProcessor';
import { SAMPLE_DASHBOARD_DATA } from '../data/sampleData';

interface DataContextValue {
  dashboardData: DashboardData;
  uploadStatus: UploadStatus;
  isLoading: boolean;
  uploadFile: (file: File) => Promise<{ rows: number; columns: string[] }>;
  clearData: () => Promise<void>;
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [dashboardData, setDashboardData] = useState<DashboardData>(SAMPLE_DASHBOARD_DATA);
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>({ hasData: false, filename: null, uploadedAt: null, rows: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const refreshData = useCallback(async () => {
    try {
      const { data } = await axios.get<{ data: RawRecord[] | null; hasData: boolean; filename: string; uploadedAt: string }>('/api/data');
      if (data.hasData && data.data) {
        const processed = processRawData(data.data);
        setDashboardData(processed);
        setUploadStatus({ hasData: true, filename: data.filename, uploadedAt: data.uploadedAt, rows: data.data.length });
      }
    } catch {
      // Silently fall back to sample data
    }
  }, []);

  const uploadFile = useCallback(async (file: File) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await axios.post<{ rows: number; columns: string[]; message: string }>('/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      await refreshData();
      setIsLoading(false);
      return { rows: data.rows, columns: data.columns };
    } catch (err) {
      setIsLoading(false);
      throw err;
    }
  }, [refreshData]);

  const clearData = useCallback(async () => {
    await axios.delete('/api/data');
    setDashboardData(SAMPLE_DASHBOARD_DATA);
    setUploadStatus({ hasData: false, filename: null, uploadedAt: null, rows: 0 });
  }, []);

  return (
    <DataContext.Provider value={{ dashboardData, uploadStatus, isLoading, uploadFile, clearData, refreshData }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
