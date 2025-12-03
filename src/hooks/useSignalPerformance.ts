import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '../contexts/LanguageContext';
import type { SignalPerformance } from '../types/api';

interface UseSignalPerformanceParams {
  traderId?: string;
}

// Mock service for signal performance
const getSignalPerformance = async (params?: UseSignalPerformanceParams): Promise<SignalPerformance[]> => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 300));

  const mockData: SignalPerformance[] = [
    {
      traderId: '524',
      traderName: 'Alex Thompson',
      traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
      totalSignals: 156,
      successfulSignals: 124,
      successRate: 79.5,
      totalReturn: 45.8,
      totalPnL: 12450.50,
      avgPnL: 79.81,
      bestTrade: 850.25,
      worstTrade: -125.50,
      chartData: [
        { timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000, value: 10000 },
        { timestamp: Date.now() - 6 * 24 * 60 * 60 * 1000, value: 10500 },
        { timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000, value: 10800 },
        { timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000, value: 11200 },
        { timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000, value: 11600 },
        { timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000, value: 11900 },
        { timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000, value: 12200 },
        { timestamp: Date.now(), value: 12450 },
      ],
    },
    {
      traderId: '789',
      traderName: 'Sarah Mitchell',
      traderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      totalSignals: 203,
      successfulSignals: 165,
      successRate: 81.3,
      totalReturn: 52.3,
      totalPnL: 15680.75,
      avgPnL: 77.24,
      bestTrade: 920.00,
      worstTrade: -98.25,
      chartData: [
        { timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000, value: 10000 },
        { timestamp: Date.now() - 6 * 24 * 60 * 60 * 1000, value: 10700 },
        { timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000, value: 11300 },
        { timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000, value: 12100 },
        { timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000, value: 13000 },
        { timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000, value: 14200 },
        { timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000, value: 15000 },
        { timestamp: Date.now(), value: 15680 },
      ],
    },
    {
      traderId: '421',
      traderName: 'Michael Chen',
      traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      totalSignals: 98,
      successfulSignals: 72,
      successRate: 73.5,
      totalReturn: 38.2,
      totalPnL: 9560.30,
      avgPnL: 97.55,
      bestTrade: 1050.75,
      worstTrade: -180.50,
      chartData: [
        { timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000, value: 7000 },
        { timestamp: Date.now() - 6 * 24 * 60 * 60 * 1000, value: 7500 },
        { timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000, value: 8000 },
        { timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000, value: 8400 },
        { timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000, value: 8800 },
        { timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000, value: 9200 },
        { timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000, value: 9400 },
        { timestamp: Date.now(), value: 9560 },
      ],
    },
  ];

  // Filter by traderId if provided
  if (params?.traderId) {
    return mockData.filter((p) => p.traderId === params.traderId);
  }

  return mockData;
};

export function useSignalPerformance(params?: UseSignalPerformanceParams) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['signal-performance', params, language],
    queryFn: () => getSignalPerformance(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}
