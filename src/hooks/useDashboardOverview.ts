import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../contexts/LanguageContext';
import type { DashboardOverview } from '../types/api';

// Mock service for dashboard overview
const getDashboardOverview = async (): Promise<DashboardOverview> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 300));

  return {
    connectedAccounts: 2,
    followingTraders: 5,
    activeSignals: 12,
    simulatedPnL: 2450.75,
    simulatedPnLPercent: 12.5,
    realizedPnL: 1890.25,
    totalAccountBalance: 25000,
  };
};

export function useDashboardOverview() {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['dashboard-overview', language],
    queryFn: getDashboardOverview,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}
