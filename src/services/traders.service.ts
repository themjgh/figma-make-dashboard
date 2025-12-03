import { apiService } from './api.service';
import { API_CONFIG } from '../config/api.config';
import type {
  GetTradersRequest,
  GetTradersResponse,
  CopyTraderRequest,
  CopyTraderResponse,
  Trader,
} from '../types/api';

class TradersService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getTraders(params?: GetTradersRequest): Promise<GetTradersResponse> {
    // In production, this would call the real API
    // For demo purposes, we return mock data
    return this.getMockTraders(params);
  }

  async getTraderById(id: string): Promise<Trader> {
    // In production: const response = await apiService.get<Trader>(API_CONFIG.endpoints.traders.details(id));
    // return response.data;
    
    const traders = await this.getMockTraders();
    const trader = traders.traders.find(t => t.id === id);
    if (!trader) {
      throw {
        message: 'Trader not found',
        code: 'NOT_FOUND',
        status: 404,
      };
    }
    return trader;
  }

  async copyTrader(request: CopyTraderRequest): Promise<CopyTraderResponse> {
    // In production: const response = await apiService.post<CopyTraderResponse>(API_CONFIG.endpoints.traders.copy, request);
    // return response.data;
    
    // Mock response
    return {
      success: true,
      copyId: `copy_${Date.now()}`,
      message: 'Successfully started copying trader',
    };
  }

  // Mock data generator
  private async getMockTraders(params?: GetTradersRequest): Promise<GetTradersResponse> {
    const locale = this.getLocale();
    let mockTraders: Trader[];
    
    if (locale === 'de') {
      mockTraders = this.getMockTradersDE();
    } else if (locale === 'fa') {
      mockTraders = this.getMockTradersFA();
    } else {
      mockTraders = this.getMockTradersEN();
    }

    const limit = params?.limit || 6;
    const page = params?.page || 1;
    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      traders: mockTraders.slice(start, end),
      total: mockTraders.length,
      page,
      totalPages: Math.ceil(mockTraders.length / limit),
    };
  }

  private generateMockChartData(): { timestamp: number; value: number }[] {
    const data = [];
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    let value = 100;

    for (let i = 30; i >= 0; i--) {
      value += (Math.random() - 0.4) * 5;
      data.push({
        timestamp: now - i * oneDay,
        value: Math.max(80, Math.min(150, value)),
      });
    }

    return data;
  }

  private getMockTradersEN(): Trader[] {
    return [
      {
        id: '1',
        name: 'Sarah Chen',
        username: '@chen12',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        return12M: 39.33,
        followers: 12500,
        totalTrades: 456,
        winRate: 73.5,
        riskScore: 6.2,
        chartData: this.generateMockChartData(),
      },
      {
        id: '2',
        name: 'Michael Torres',
        username: '@mtorres',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        return12M: 45.67,
        followers: 18900,
        totalTrades: 612,
        winRate: 78.2,
        riskScore: 7.5,
        chartData: this.generateMockChartData(),
      },
      {
        id: '3',
        name: 'Emily Rodriguez',
        username: '@erodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
        return12M: 52.18,
        followers: 24300,
        totalTrades: 789,
        winRate: 81.3,
        riskScore: 8.1,
        chartData: this.generateMockChartData(),
      },
      {
        id: '4',
        name: 'James Park',
        username: '@jpark',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
        return12M: 38.92,
        followers: 15600,
        totalTrades: 523,
        winRate: 75.8,
        riskScore: 6.8,
        chartData: this.generateMockChartData(),
      },
      {
        id: '5',
        name: 'Lisa Wang',
        username: '@lwang',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
        return12M: 41.25,
        followers: 19200,
        totalTrades: 634,
        winRate: 76.9,
        riskScore: 7.2,
        chartData: this.generateMockChartData(),
      },
      {
        id: '6',
        name: 'David Kim',
        username: '@dkim',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
        return12M: 48.73,
        followers: 21800,
        totalTrades: 701,
        winRate: 79.4,
        riskScore: 7.9,
        chartData: this.generateMockChartData(),
      },
    ];
  }

  private getMockTradersDE(): Trader[] {
    return [
      {
        id: '1',
        name: 'Sarah Chen',
        username: '@chen12',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        return12M: 39.33,
        followers: 12500,
        totalTrades: 456,
        winRate: 73.5,
        riskScore: 6.2,
        chartData: this.generateMockChartData(),
      },
      {
        id: '2',
        name: 'Michael Torres',
        username: '@mtorres',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        return12M: 45.67,
        followers: 18900,
        totalTrades: 612,
        winRate: 78.2,
        riskScore: 7.5,
        chartData: this.generateMockChartData(),
      },
      {
        id: '3',
        name: 'Emily Rodriguez',
        username: '@erodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
        return12M: 52.18,
        followers: 24300,
        totalTrades: 789,
        winRate: 81.3,
        riskScore: 8.1,
        chartData: this.generateMockChartData(),
      },
      {
        id: '4',
        name: 'James Park',
        username: '@jpark',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
        return12M: 38.92,
        followers: 15600,
        totalTrades: 523,
        winRate: 75.8,
        riskScore: 6.8,
        chartData: this.generateMockChartData(),
      },
      {
        id: '5',
        name: 'Lisa Wang',
        username: '@lwang',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
        return12M: 41.25,
        followers: 19200,
        totalTrades: 634,
        winRate: 76.9,
        riskScore: 7.2,
        chartData: this.generateMockChartData(),
      },
      {
        id: '6',
        name: 'David Kim',
        username: '@dkim',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
        return12M: 48.73,
        followers: 21800,
        totalTrades: 701,
        winRate: 79.4,
        riskScore: 7.9,
        chartData: this.generateMockChartData(),
      },
    ];
  }

  private getMockTradersFA(): Trader[] {
    return [
      {
        id: '1',
        name: 'Sarah Chen',
        username: '@chen12',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
        return12M: 39.33,
        followers: 12500,
        totalTrades: 456,
        winRate: 73.5,
        riskScore: 6.2,
        chartData: this.generateMockChartData(),
      },
      {
        id: '2',
        name: 'Michael Torres',
        username: '@mtorres',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
        return12M: 45.67,
        followers: 18900,
        totalTrades: 612,
        winRate: 78.2,
        riskScore: 7.5,
        chartData: this.generateMockChartData(),
      },
      {
        id: '3',
        name: 'Emily Rodriguez',
        username: '@erodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
        return12M: 52.18,
        followers: 24300,
        totalTrades: 789,
        winRate: 81.3,
        riskScore: 8.1,
        chartData: this.generateMockChartData(),
      },
      {
        id: '4',
        name: 'James Park',
        username: '@jpark',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
        return12M: 38.92,
        followers: 15600,
        totalTrades: 523,
        winRate: 75.8,
        riskScore: 6.8,
        chartData: this.generateMockChartData(),
      },
      {
        id: '5',
        name: 'Lisa Wang',
        username: '@lwang',
        avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop',
        return12M: 41.25,
        followers: 19200,
        totalTrades: 634,
        winRate: 76.9,
        riskScore: 7.2,
        chartData: this.generateMockChartData(),
      },
      {
        id: '6',
        name: 'David Kim',
        username: '@dkim',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
        return12M: 48.73,
        followers: 21800,
        totalTrades: 701,
        winRate: 79.4,
        riskScore: 7.9,
        chartData: this.generateMockChartData(),
      },
    ];
  }
}

export const tradersService = new TradersService();
