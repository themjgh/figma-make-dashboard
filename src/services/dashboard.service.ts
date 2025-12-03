import type { GetDashboardResponse, DashboardData } from '../types/api';

class DashboardService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getDashboardData(): Promise<DashboardData> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));

    const locale = this.getLocale();
    return this.getMockDashboardData(locale);
  }

  private getMockDashboardData(locale: 'en' | 'de' | 'fa'): DashboardData {
    const traders = this.getMockBigMovers(locale);

    return {
      portfolioStats: {
        cash: 52420.50,
        holdings: 47200.00,
        totalValue: 99620.50,
        changePercent: 12.5,
        chartData: [
          { date: '2024-01', value: 85000 },
          { date: '2024-02', value: 87500 },
          { date: '2024-03', value: 89000 },
          { date: '2024-04', value: 91200 },
          { date: '2024-05', value: 93800 },
          { date: '2024-06', value: 95500 },
          { date: '2024-07', value: 97200 },
          { date: '2024-08', value: 99620.50 },
        ],
      },
      bigMovers: traders,
      hasSubscription: false,
    };
  }

  private getMockBigMovers(locale: 'en' | 'de' | 'fa') {
    if (locale === 'de') {
      return [
        {
          id: '1',
          name: 'Thomas Weber',
          symbol: 'TW',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          changePercent: 24.5,
          currentPrice: 1245.50,
          chartData: [100, 105, 103, 110, 115, 112, 118, 124.5],
        },
        {
          id: '2',
          name: 'Anna Schmidt',
          symbol: 'AS',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
          changePercent: 18.2,
          currentPrice: 890.25,
          chartData: [100, 98, 102, 108, 105, 112, 115, 118.2],
        },
        {
          id: '3',
          name: 'Michael Müller',
          symbol: 'MM',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          changePercent: 15.8,
          currentPrice: 2340.75,
          chartData: [100, 103, 106, 104, 108, 111, 113, 115.8],
        },
        {
          id: '4',
          name: 'Sophie Wagner',
          symbol: 'SW',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
          changePercent: -8.3,
          currentPrice: 567.80,
          chartData: [100, 98, 95, 93, 90, 92, 91, 91.7],
        },
      ];
    } else if (locale === 'fa') {
      return [
        {
          id: '1',
          name: 'رضا احمدی',
          symbol: 'RA',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          changePercent: 24.5,
          currentPrice: 1245.50,
          chartData: [100, 105, 103, 110, 115, 112, 118, 124.5],
        },
        {
          id: '2',
          name: 'فاطمه حسینی',
          symbol: 'FH',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
          changePercent: 18.2,
          currentPrice: 890.25,
          chartData: [100, 98, 102, 108, 105, 112, 115, 118.2],
        },
        {
          id: '3',
          name: 'علی محمدی',
          symbol: 'AM',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          changePercent: 15.8,
          currentPrice: 2340.75,
          chartData: [100, 103, 106, 104, 108, 111, 113, 115.8],
        },
        {
          id: '4',
          name: 'مریم کریمی',
          symbol: 'MK',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
          changePercent: -8.3,
          currentPrice: 567.80,
          chartData: [100, 98, 95, 93, 90, 92, 91, 91.7],
        },
      ];
    } else {
      return [
        {
          id: '1',
          name: 'David Chen',
          symbol: 'DC',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
          changePercent: 24.5,
          currentPrice: 1245.50,
          chartData: [100, 105, 103, 110, 115, 112, 118, 124.5],
        },
        {
          id: '2',
          name: 'Emma Wilson',
          symbol: 'EW',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
          changePercent: 18.2,
          currentPrice: 890.25,
          chartData: [100, 98, 102, 108, 105, 112, 115, 118.2],
        },
        {
          id: '3',
          name: 'Michael Brown',
          symbol: 'MB',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
          changePercent: 15.8,
          currentPrice: 2340.75,
          chartData: [100, 103, 106, 104, 108, 111, 113, 115.8],
        },
        {
          id: '4',
          name: 'Sarah Johnson',
          symbol: 'SJ',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
          changePercent: -8.3,
          currentPrice: 567.80,
          chartData: [100, 98, 95, 93, 90, 92, 91, 91.7],
        },
      ];
    }
  }
}

export const dashboardService = new DashboardService();
