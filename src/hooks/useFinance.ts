import { useState, useEffect } from 'react';

export interface FinanceReport {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category?: string;
}

const STORAGE_KEY = 'finance_reports';

export function useFinance() {
  const [reports, setReports] = useState<FinanceReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setReports(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading reports:', error);
      }
    }
    setLoading(false);
  }, []);

  const save = (data: FinanceReport[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setReports(data);
  };

  const addReport = (report: Omit<FinanceReport, 'id'>) => {
    const newReport: FinanceReport = {
      ...report,
      id: Date.now().toString(),
    };
    save([...reports, newReport]);
    return newReport;
  };

  const updateReport = (id: string, updates: Partial<FinanceReport>) => {
    const updated = reports.map(r => r.id === id ? { ...r, ...updates } : r);
    save(updated);
  };

  const deleteReport = (id: string) => {
    save(reports.filter(r => r.id !== id));
  };

  const getTotalIncome = () => {
    return reports
      .filter(r => r.type === 'income')
      .reduce((sum, r) => sum + r.amount, 0);
  };

  const getTotalExpense = () => {
    return reports
      .filter(r => r.type === 'expense')
      .reduce((sum, r) => sum + r.amount, 0);
  };

  return {
    reports,
    loading,
    addReport,
    updateReport,
    deleteReport,
    getTotalIncome,
    getTotalExpense,
  };
}
