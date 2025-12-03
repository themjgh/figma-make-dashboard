import type {
  GetSignalsRequest,
  GetSignalsResponse,
  Signal,
  SignalDetail,
  GetSignalDetailResponse,
  Market,
  SignalType,
  SignalStatus,
  AccuracyBadge,
  Timeframe,
} from '../types/api';

class SignalsService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getSignals(params?: GetSignalsRequest): Promise<GetSignalsResponse> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const locale = this.getLocale();
    let mockSignals: Signal[];

    if (locale === 'de') {
      mockSignals = this.getMockSignalsDE();
    } else if (locale === 'fa') {
      mockSignals = this.getMockSignalsFA();
    } else {
      mockSignals = this.getMockSignalsEN();
    }

    // Apply filters
    let filteredSignals = [...mockSignals];

    if (params?.market) {
      filteredSignals = filteredSignals.filter((s) => s.market === params.market);
    }

    if (params?.symbol) {
      filteredSignals = filteredSignals.filter((s) =>
        s.symbol.toLowerCase().includes(params.symbol!.toLowerCase())
      );
    }

    if (params?.signalType) {
      filteredSignals = filteredSignals.filter((s) => s.signalType === params.signalType);
    }

    if (params?.timeframe) {
      filteredSignals = filteredSignals.filter((s) => s.timeframe === params.timeframe);
    }

    if (params?.status) {
      filteredSignals = filteredSignals.filter((s) => s.status === params.status);
    }

    if (params?.traderId) {
      filteredSignals = filteredSignals.filter((s) => s.traderId === params.traderId);
    }

    // Apply sorting
    if (params?.sortBy) {
      filteredSignals.sort((a, b) => {
        const sortBy = params.sortBy!;
        const order = params.order === 'desc' ? -1 : 1;

        if (sortBy === 'createdAt') {
          return order * (new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        }
        if (sortBy === 'riskReward') {
          return order * (b.riskReward - a.riskReward);
        }
        if (sortBy === 'confidence') {
          return order * ((b.confidence || 0) - (a.confidence || 0));
        }
        return 0;
      });
    } else {
      // Default sort by createdAt descending
      filteredSignals.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    // Pagination
    const page = params?.page || 1;
    const limit = params?.limit || 20;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedSignals = filteredSignals.slice(startIndex, endIndex);

    return {
      signals: paginatedSignals,
      total: filteredSignals.length,
      page,
      totalPages: Math.ceil(filteredSignals.length / limit),
    };
  }

  private getMockSignalsEN(): Signal[] {
    const now = new Date();
    const signals: Signal[] = [
      {
        id: '12059',
        traderId: '524',
        traderName: 'Alex Thompson',
        traderUsername: '@alextrader',
        traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'DOT/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 2.261,
        tp1: 2.285,
        tp2: 2.312,
        tp3: 2.353,
        tp4: 2.4,
        stopLoss: 2.2,
        status: 'ready_to_enter',
        createdAt: new Date(now.getTime() - 16 * 60 * 1000).toISOString(),
        timeframe: '4h',
        tags: ['Day Trade', 'Trending', 'Fibonacci'],
        riskReward: 2.3,
        confidence: 85,
      },
      {
        id: '12058',
        traderId: '789',
        traderName: 'Sarah Mitchell',
        traderUsername: '@sarahcrypto',
        traderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'BTC/USDT',
        market: 'crypto',
        signalType: 'SELL_SHORT',
        entryPrice: 45200,
        tp1: 44800,
        tp2: 44500,
        tp3: 44000,
        stopLoss: 45600,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 45 * 60 * 1000).toISOString(),
        timeframe: '1h',
        tags: ['Scalping', 'Support/Resistance'],
        riskReward: 1.8,
        confidence: 78,
      },
      {
        id: '12057',
        traderId: '421',
        traderName: 'Michael Chen',
        traderUsername: '@michentrader',
        traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        traderAccuracy: 'medium',
        symbol: 'ETH/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 2450,
        tp1: 2480,
        tp2: 2510,
        tp3: 2550,
        stopLoss: 2420,
        status: 'hit_tp',
        createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        executedAt: new Date(now.getTime() - 1.5 * 60 * 60 * 1000).toISOString(),
        timeframe: '1d',
        tags: ['Swing Trade', 'Trend Following'],
        riskReward: 3.3,
        confidence: 92,
        pnl: 1.22,
      },
      {
        id: '12056',
        traderId: '524',
        traderName: 'Alex Thompson',
        traderUsername: '@alextrader',
        traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'SOL/USDT',
        market: 'crypto',
        signalType: 'BUY',
        entryPrice: 95.5,
        tp1: 97.2,
        tp2: 99.0,
        tp3: 101.5,
        stopLoss: 93.8,
        status: 'missed_entry',
        createdAt: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
        timeframe: '30m',
        tags: ['Breakout', 'Volume Analysis'],
        riskReward: 2.1,
        confidence: 68,
      },
      {
        id: '12055',
        traderId: '312',
        traderName: 'Emma Rodriguez',
        traderUsername: '@emmafx',
        traderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'EUR/USD',
        market: 'forex',
        signalType: 'SELL',
        entryPrice: 1.0875,
        tp1: 1.0850,
        tp2: 1.0825,
        stopLoss: 1.0900,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
        timeframe: '15m',
        tags: ['News Trading', 'Economic Calendar'],
        riskReward: 2.0,
        confidence: 75,
      },
      {
        id: '12054',
        traderId: '789',
        traderName: 'Sarah Mitchell',
        traderUsername: '@sarahcrypto',
        traderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'ADA/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 0.385,
        tp1: 0.392,
        tp2: 0.400,
        tp3: 0.410,
        stopLoss: 0.375,
        status: 'hit_sl',
        createdAt: new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString(),
        executedAt: new Date(now.getTime() - 7 * 60 * 60 * 1000).toISOString(),
        timeframe: '1h',
        tags: ['Day Trade', 'Pattern'],
        riskReward: 1.7,
        confidence: 65,
        pnl: -2.6,
      },
      {
        id: '12053',
        traderId: '421',
        traderName: 'Michael Chen',
        traderUsername: '@michentrader',
        traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        traderAccuracy: 'medium',
        symbol: 'AAPL',
        market: 'stocks',
        signalType: 'BUY',
        entryPrice: 178.5,
        tp1: 182.0,
        tp2: 185.5,
        stopLoss: 176.0,
        status: 'ready_to_enter',
        createdAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(),
        timeframe: '1d',
        tags: ['Earnings', 'Technical Analysis'],
        riskReward: 2.8,
        confidence: 80,
      },
      {
        id: '12052',
        traderId: '312',
        traderName: 'Emma Rodriguez',
        traderUsername: '@emmafx',
        traderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'XAU/USD',
        market: 'commodities',
        signalType: 'BUY',
        entryPrice: 2050,
        tp1: 2065,
        tp2: 2080,
        tp3: 2100,
        stopLoss: 2040,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
        timeframe: '4h',
        tags: ['Safe Haven', 'Macro'],
        riskReward: 5.0,
        confidence: 88,
      },
    ];

    return signals;
  }

  private getMockSignalsDE(): Signal[] {
    const now = new Date();
    const signals: Signal[] = [
      {
        id: '12059',
        traderId: '524',
        traderName: 'Alex Thompson',
        traderUsername: '@alextrader',
        traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'DOT/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 2.261,
        tp1: 2.285,
        tp2: 2.312,
        tp3: 2.353,
        tp4: 2.4,
        stopLoss: 2.2,
        status: 'ready_to_enter',
        createdAt: new Date(now.getTime() - 16 * 60 * 1000).toISOString(),
        timeframe: '4h',
        tags: ['Tageshandel', 'Trend', 'Fibonacci'],
        riskReward: 2.3,
        confidence: 85,
      },
      {
        id: '12058',
        traderId: '789',
        traderName: 'Sarah Mitchell',
        traderUsername: '@sarahcrypto',
        traderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'BTC/USDT',
        market: 'crypto',
        signalType: 'SELL_SHORT',
        entryPrice: 45200,
        tp1: 44800,
        tp2: 44500,
        tp3: 44000,
        stopLoss: 45600,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 45 * 60 * 1000).toISOString(),
        timeframe: '1h',
        tags: ['Scalping', 'Unterstützung/Widerstand'],
        riskReward: 1.8,
        confidence: 78,
      },
      {
        id: '12057',
        traderId: '421',
        traderName: 'Michael Chen',
        traderUsername: '@michentrader',
        traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        traderAccuracy: 'medium',
        symbol: 'ETH/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 2450,
        tp1: 2480,
        tp2: 2510,
        tp3: 2550,
        stopLoss: 2420,
        status: 'hit_tp',
        createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        executedAt: new Date(now.getTime() - 1.5 * 60 * 60 * 1000).toISOString(),
        timeframe: '1d',
        tags: ['Swing-Trading', 'Trendfolge'],
        riskReward: 3.3,
        confidence: 92,
        pnl: 1.22,
      },
      {
        id: '12056',
        traderId: '524',
        traderName: 'Alex Thompson',
        traderUsername: '@alextrader',
        traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'SOL/USDT',
        market: 'crypto',
        signalType: 'BUY',
        entryPrice: 95.5,
        tp1: 97.2,
        tp2: 99.0,
        tp3: 101.5,
        stopLoss: 93.8,
        status: 'missed_entry',
        createdAt: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
        timeframe: '30m',
        tags: ['Ausbruch', 'Volumenanalyse'],
        riskReward: 2.1,
        confidence: 68,
      },
      {
        id: '12055',
        traderId: '312',
        traderName: 'Emma Rodriguez',
        traderUsername: '@emmafx',
        traderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'EUR/USD',
        market: 'forex',
        signalType: 'SELL',
        entryPrice: 1.0875,
        tp1: 1.0850,
        tp2: 1.0825,
        stopLoss: 1.0900,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
        timeframe: '15m',
        tags: ['Nachrichtenhandel', 'Wirtschaftskalender'],
        riskReward: 2.0,
        confidence: 75,
      },
      {
        id: '12054',
        traderId: '789',
        traderName: 'Sarah Mitchell',
        traderUsername: '@sarahcrypto',
        traderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'ADA/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 0.385,
        tp1: 0.392,
        tp2: 0.400,
        tp3: 0.410,
        stopLoss: 0.375,
        status: 'hit_sl',
        createdAt: new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString(),
        executedAt: new Date(now.getTime() - 7 * 60 * 60 * 1000).toISOString(),
        timeframe: '1h',
        tags: ['Tageshandel', 'Muster'],
        riskReward: 1.7,
        confidence: 65,
        pnl: -2.6,
      },
      {
        id: '12053',
        traderId: '421',
        traderName: 'Michael Chen',
        traderUsername: '@michentrader',
        traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        traderAccuracy: 'medium',
        symbol: 'AAPL',
        market: 'stocks',
        signalType: 'BUY',
        entryPrice: 178.5,
        tp1: 182.0,
        tp2: 185.5,
        stopLoss: 176.0,
        status: 'ready_to_enter',
        createdAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(),
        timeframe: '1d',
        tags: ['Earnings', 'Technische Analyse'],
        riskReward: 2.8,
        confidence: 80,
      },
      {
        id: '12052',
        traderId: '312',
        traderName: 'Emma Rodriguez',
        traderUsername: '@emmafx',
        traderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'XAU/USD',
        market: 'commodities',
        signalType: 'BUY',
        entryPrice: 2050,
        tp1: 2065,
        tp2: 2080,
        tp3: 2100,
        stopLoss: 2040,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
        timeframe: '4h',
        tags: ['Sicherer Hafen', 'Makro'],
        riskReward: 5.0,
        confidence: 88,
      },
    ];

    return signals;
  }

  private getMockSignalsFA(): Signal[] {
    const now = new Date();
    const signals: Signal[] = [
      {
        id: '12059',
        traderId: '524',
        traderName: 'الکس تامپسون',
        traderUsername: '@alextrader',
        traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'DOT/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 2.261,
        tp1: 2.285,
        tp2: 2.312,
        tp3: 2.353,
        tp4: 2.4,
        stopLoss: 2.2,
        status: 'ready_to_enter',
        createdAt: new Date(now.getTime() - 16 * 60 * 1000).toISOString(),
        timeframe: '4h',
        tags: ['معامله روزانه', 'روند', 'فیبوناچی'],
        riskReward: 2.3,
        confidence: 85,
      },
      {
        id: '12058',
        traderId: '789',
        traderName: 'سارا میچل',
        traderUsername: '@sarahcrypto',
        traderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'BTC/USDT',
        market: 'crypto',
        signalType: 'SELL_SHORT',
        entryPrice: 45200,
        tp1: 44800,
        tp2: 44500,
        tp3: 44000,
        stopLoss: 45600,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 45 * 60 * 1000).toISOString(),
        timeframe: '1h',
        tags: ['اسکالپینگ', 'حمایت/مقاومت'],
        riskReward: 1.8,
        confidence: 78,
      },
      {
        id: '12057',
        traderId: '421',
        traderName: 'مایکل چن',
        traderUsername: '@michentrader',
        traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        traderAccuracy: 'medium',
        symbol: 'ETH/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 2450,
        tp1: 2480,
        tp2: 2510,
        tp3: 2550,
        stopLoss: 2420,
        status: 'hit_tp',
        createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        executedAt: new Date(now.getTime() - 1.5 * 60 * 60 * 1000).toISOString(),
        timeframe: '1d',
        tags: ['سوئینگ', 'دنبال‌کننده روند'],
        riskReward: 3.3,
        confidence: 92,
        pnl: 1.22,
      },
      {
        id: '12056',
        traderId: '524',
        traderName: 'الکس تامپسون',
        traderUsername: '@alextrader',
        traderAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'SOL/USDT',
        market: 'crypto',
        signalType: 'BUY',
        entryPrice: 95.5,
        tp1: 97.2,
        tp2: 99.0,
        tp3: 101.5,
        stopLoss: 93.8,
        status: 'missed_entry',
        createdAt: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
        timeframe: '30m',
        tags: ['شکست', 'تحلیل حجم'],
        riskReward: 2.1,
        confidence: 68,
      },
      {
        id: '12055',
        traderId: '312',
        traderName: 'اما رودریگز',
        traderUsername: '@emmafx',
        traderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'EUR/USD',
        market: 'forex',
        signalType: 'SELL',
        entryPrice: 1.0875,
        tp1: 1.0850,
        tp2: 1.0825,
        stopLoss: 1.0900,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
        timeframe: '15m',
        tags: ['معامله خبری', 'تقویم اقتصادی'],
        riskReward: 2.0,
        confidence: 75,
      },
      {
        id: '12054',
        traderId: '789',
        traderName: 'سارا میچل',
        traderUsername: '@sarahcrypto',
        traderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'ADA/USDT',
        market: 'crypto',
        signalType: 'BUY_LONG',
        entryPrice: 0.385,
        tp1: 0.392,
        tp2: 0.400,
        tp3: 0.410,
        stopLoss: 0.375,
        status: 'hit_sl',
        createdAt: new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString(),
        executedAt: new Date(now.getTime() - 7 * 60 * 60 * 1000).toISOString(),
        timeframe: '1h',
        tags: ['معامله روزانه', 'الگو'],
        riskReward: 1.7,
        confidence: 65,
        pnl: -2.6,
      },
      {
        id: '12053',
        traderId: '421',
        traderName: 'مایکل چن',
        traderUsername: '@michentrader',
        traderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        traderAccuracy: 'medium',
        symbol: 'AAPL',
        market: 'stocks',
        signalType: 'BUY',
        entryPrice: 178.5,
        tp1: 182.0,
        tp2: 185.5,
        stopLoss: 176.0,
        status: 'ready_to_enter',
        createdAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(),
        timeframe: '1d',
        tags: ['سود', 'تحلیل تکنیکال'],
        riskReward: 2.8,
        confidence: 80,
      },
      {
        id: '12052',
        traderId: '312',
        traderName: 'اما رودریگز',
        traderUsername: '@emmafx',
        traderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
        traderAccuracy: 'high',
        symbol: 'XAU/USD',
        market: 'commodities',
        signalType: 'BUY',
        entryPrice: 2050,
        tp1: 2065,
        tp2: 2080,
        tp3: 2100,
        stopLoss: 2040,
        status: 'active_trade',
        createdAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
        timeframe: '4h',
        tags: ['پناهگاه امن', 'کلان'],
        riskReward: 5.0,
        confidence: 88,
      },
    ];

    return signals;
  }

  async getSignalDetail(signalId: string): Promise<SignalDetail> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));

    const locale = this.getLocale();
    let mockSignals: Signal[];

    if (locale === 'de') {
      mockSignals = this.getMockSignalsDE();
    } else if (locale === 'fa') {
      mockSignals = this.getMockSignalsFA();
    } else {
      mockSignals = this.getMockSignalsEN();
    }

    const signal = mockSignals.find((s) => s.id === signalId);
    if (!signal) {
      throw new Error('Signal not found');
    }

    // Create detailed version with additional trader info
    const signalDetail: SignalDetail = {
      ...signal,
      description: this.getSignalDescription(locale, signal),
      analysis: this.getSignalAnalysis(locale, signal),
      traderFollowers: Math.floor(Math.random() * 5000) + 1000,
      traderWinRate: 65 + Math.random() * 25,
      traderRiskScore: 3 + Math.random() * 4,
      traderTotalTrades: Math.floor(Math.random() * 500) + 100,
      traderReturn12M: 15 + Math.random() * 85,
      relatedSignals: mockSignals.filter((s) => s.traderId === signal.traderId && s.id !== signal.id).slice(0, 3),
      priceHistory: this.generatePriceHistory(),
    };

    return signalDetail;
  }

  private getSignalDescription(locale: 'en' | 'de' | 'fa', signal: Signal): string {
    if (locale === 'de') {
      return `${signal.signalType.includes('BUY') ? 'Kauf' : 'Verkauf'}-Signal für ${signal.symbol}. Einstiegspreis bei ${signal.entryPrice.toLocaleString()}. Mehrere Gewinnziele mit einem R/R-Verhältnis von ${signal.riskReward.toFixed(1)}.`;
    } else if (locale === 'fa') {
      return `سیگنال ${signal.signalType.includes('BUY') ? 'خرید' : 'فروش'} برای ${signal.symbol}. قیمت ورود ${signal.entryPrice.toLocaleString()}. اهداف متعدد با نسبت R/R برابر ${signal.riskReward.toFixed(1)}.`;
    } else {
      return `${signal.signalType.includes('BUY') ? 'Buy' : 'Sell'} signal for ${signal.symbol}. Entry at ${signal.entryPrice.toLocaleString()}. Multiple profit targets with ${signal.riskReward.toFixed(1)} R/R ratio.`;
    }
  }

  private getSignalAnalysis(locale: 'en' | 'de' | 'fa', signal: Signal): string {
    if (locale === 'de') {
      return `Technische Analyse zeigt starke ${signal.signalType.includes('BUY') ? 'bullische' : 'bärische'} Signale. Der ${signal.timeframe || '4h'}-Zeitrahmen zeigt klare Trends mit Unterstützung durch Volumenindikatoren.`;
    } else if (locale === 'fa') {
      return `تحلیل تکنیکال سیگنال‌های ${signal.signalType.includes('BUY') ? 'صعودی' : 'نزولی'} قوی را نشان می‌دهد. تایم‌فریم ${signal.timeframe || '4h'} روندهای واضحی را با پشتیبانی اندیکاتورهای حجم نشان می‌دهد.`;
    } else {
      return `Technical analysis shows strong ${signal.signalType.includes('BUY') ? 'bullish' : 'bearish'} signals. The ${signal.timeframe || '4h'} timeframe reveals clear trends supported by volume indicators.`;
    }
  }

  private generatePriceHistory(): Array<{ timestamp: number; value: number }> {
    const now = Date.now();
    const history = [];
    for (let i = 30; i >= 0; i--) {
      history.push({
        timestamp: now - i * 60 * 60 * 1000,
        value: 100 + Math.random() * 20 - 10,
      });
    }
    return history;
  }
}

export const signalsService = new SignalsService();
