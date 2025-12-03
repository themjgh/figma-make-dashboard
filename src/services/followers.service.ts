import {
  Follower,
  FollowersAnalytics,
  GetFollowersRequest,
  GetFollowersResponse,
} from '../types/followers';

class FollowersService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getFollowers(params?: GetFollowersRequest): Promise<GetFollowersResponse> {
    // Mock implementation - replace with real API call
    return this.getMockFollowers(params);
  }

  async getFollowerDetails(followerId: string): Promise<Follower> {
    const locale = this.getLocale();
    const followers = locale === 'de' 
      ? this.getMockFollowersDE() 
      : locale === 'fa'
      ? this.getMockFollowersFA()
      : this.getMockFollowersEN();
    
    const follower = followers.find(f => f.id === followerId);
    if (!follower) {
      throw new Error('Follower not found');
    }
    return follower;
  }

  async removeFollower(followerId: string): Promise<void> {
    // Mock implementation
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  private async getMockFollowers(params?: GetFollowersRequest): Promise<GetFollowersResponse> {
    const locale = this.getLocale();
    let followers: Follower[];

    if (locale === 'de') {
      followers = this.getMockFollowersDE();
    } else if (locale === 'fa') {
      followers = this.getMockFollowersFA();
    } else {
      followers = this.getMockFollowersEN();
    }

    // Apply filters
    let filtered = [...followers];
    
    if (params?.market && params.market !== 'all') {
      filtered = filtered.filter(f => f.markets.includes(params.market!));
    }
    
    if (params?.investmentMin !== undefined) {
      filtered = filtered.filter(f => f.totalDeposited >= params.investmentMin!);
    }
    
    if (params?.investmentMax !== undefined) {
      filtered = filtered.filter(f => f.totalDeposited <= params.investmentMax!);
    }
    
    if (params?.profitMin !== undefined) {
      filtered = filtered.filter(f => f.profitLoss >= params.profitMin!);
    }
    
    if (params?.profitMax !== undefined) {
      filtered = filtered.filter(f => f.profitLoss <= params.profitMax!);
    }
    
    if (params?.status) {
      filtered = filtered.filter(f => f.status === params.status);
    }

    // Apply sorting
    if (params?.sortBy) {
      filtered.sort((a, b) => {
        let aVal: number | string = 0;
        let bVal: number | string = 0;
        
        switch (params.sortBy) {
          case 'startDate':
            aVal = new Date(a.copyStartDate).getTime();
            bVal = new Date(b.copyStartDate).getTime();
            break;
          case 'investment':
            aVal = a.totalDeposited;
            bVal = b.totalDeposited;
            break;
          case 'profitLoss':
            aVal = a.profitLoss;
            bVal = b.profitLoss;
            break;
          case 'performance':
            aVal = a.performancePercent;
            bVal = b.performancePercent;
            break;
        }
        
        const order = params.sortOrder === 'desc' ? -1 : 1;
        return aVal > bVal ? order : aVal < bVal ? -order : 0;
      });
    }

    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const start = (page - 1) * limit;
    const end = start + limit;
    const paginated = filtered.slice(start, end);

    return {
      followers: paginated,
      total: filtered.length,
      page,
      totalPages: Math.ceil(filtered.length / limit),
      analytics: this.getMockAnalytics(locale),
    };
  }

  private getMockFollowersEN(): Follower[] {
    return [
      {
        id: '1',
        name: 'Sarah Johnson',
        avatar: 'https://i.pravatar.cc/150?img=1',
        totalDeposited: 50000,
        currentlyAllocated: 52500,
        profitLoss: 2500,
        performancePercent: 5.0,
        copyStartDate: '2024-01-15',
        status: 'active',
        markets: ['crypto', 'forex'],
        riskScore: 6.5,
        monthlyProfit: [
          { month: 'Jan', profit: 800 },
          { month: 'Feb', profit: 1200 },
          { month: 'Mar', profit: 500 },
        ],
        investmentHistory: [
          { date: '2024-01-15', amount: 30000, type: 'deposit' },
          { date: '2024-02-01', amount: 20000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-20', tradePair: 'BTC/USD', profit: 320 },
          { date: '2024-03-18', tradePair: 'EUR/USD', profit: 180 },
        ],
      },
      {
        id: '2',
        name: 'Michael Chen',
        avatar: 'https://i.pravatar.cc/150?img=2',
        totalDeposited: 75000,
        currentlyAllocated: 81750,
        profitLoss: 6750,
        performancePercent: 9.0,
        copyStartDate: '2023-11-20',
        status: 'active',
        markets: ['crypto', 'stocks'],
        riskScore: 7.8,
        monthlyProfit: [
          { month: 'Jan', profit: 2100 },
          { month: 'Feb', profit: 2800 },
          { month: 'Mar', profit: 1850 },
        ],
        investmentHistory: [
          { date: '2023-11-20', amount: 75000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-21', tradePair: 'ETH/USD', profit: 520 },
          { date: '2024-03-19', tradePair: 'AAPL', profit: 290 },
        ],
      },
      {
        id: '3',
        name: 'Emma Rodriguez',
        avatar: 'https://i.pravatar.cc/150?img=3',
        totalDeposited: 30000,
        currentlyAllocated: 27900,
        profitLoss: -2100,
        performancePercent: -7.0,
        copyStartDate: '2024-02-10',
        status: 'high-risk',
        markets: ['forex'],
        riskScore: 8.5,
        monthlyProfit: [
          { month: 'Feb', profit: -800 },
          { month: 'Mar', profit: -1300 },
        ],
        investmentHistory: [
          { date: '2024-02-10', amount: 30000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-20', tradePair: 'GBP/USD', profit: -180 },
          { date: '2024-03-17', tradePair: 'USD/JPY', profit: -220 },
        ],
      },
      {
        id: '4',
        name: 'David Park',
        avatar: 'https://i.pravatar.cc/150?img=4',
        totalDeposited: 100000,
        currentlyAllocated: 103000,
        profitLoss: 3000,
        performancePercent: 3.0,
        copyStartDate: '2023-09-05',
        status: 'active',
        markets: ['crypto', 'forex', 'stocks'],
        riskScore: 5.2,
        monthlyProfit: [
          { month: 'Jan', profit: 1200 },
          { month: 'Feb', profit: 900 },
          { month: 'Mar', profit: 900 },
        ],
        investmentHistory: [
          { date: '2023-09-05', amount: 100000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-21', tradePair: 'BTC/USD', profit: 430 },
          { date: '2024-03-20', tradePair: 'TSLA', profit: 310 },
        ],
      },
      {
        id: '5',
        name: 'Lisa Anderson',
        avatar: 'https://i.pravatar.cc/150?img=5',
        totalDeposited: 45000,
        currentlyAllocated: 45000,
        profitLoss: 0,
        performancePercent: 0.0,
        copyStartDate: '2024-03-15',
        status: 'paused',
        markets: ['crypto'],
        riskScore: 4.0,
        monthlyProfit: [
          { month: 'Mar', profit: 0 },
        ],
        investmentHistory: [
          { date: '2024-03-15', amount: 45000, type: 'deposit' },
        ],
        tradeSyncHistory: [],
      },
      {
        id: '6',
        name: 'James Wilson',
        avatar: 'https://i.pravatar.cc/150?img=6',
        totalDeposited: 85000,
        currentlyAllocated: 93500,
        profitLoss: 8500,
        performancePercent: 10.0,
        copyStartDate: '2023-12-01',
        status: 'active',
        markets: ['stocks', 'forex'],
        riskScore: 6.0,
        monthlyProfit: [
          { month: 'Jan', profit: 3200 },
          { month: 'Feb', profit: 2800 },
          { month: 'Mar', profit: 2500 },
        ],
        investmentHistory: [
          { date: '2023-12-01', amount: 85000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-22', tradePair: 'GOOGL', profit: 580 },
          { date: '2024-03-21', tradePair: 'EUR/GBP', profit: 420 },
        ],
      },
    ];
  }

  private getMockFollowersDE(): Follower[] {
    return [
      {
        id: '1',
        name: 'Sarah Johnson',
        avatar: 'https://i.pravatar.cc/150?img=1',
        totalDeposited: 50000,
        currentlyAllocated: 52500,
        profitLoss: 2500,
        performancePercent: 5.0,
        copyStartDate: '2024-01-15',
        status: 'active',
        markets: ['crypto', 'forex'],
        riskScore: 6.5,
        monthlyProfit: [
          { month: 'Jan', profit: 800 },
          { month: 'Feb', profit: 1200 },
          { month: 'Mär', profit: 500 },
        ],
        investmentHistory: [
          { date: '2024-01-15', amount: 30000, type: 'deposit' },
          { date: '2024-02-01', amount: 20000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-20', tradePair: 'BTC/USD', profit: 320 },
          { date: '2024-03-18', tradePair: 'EUR/USD', profit: 180 },
        ],
      },
      {
        id: '2',
        name: 'Michael Chen',
        avatar: 'https://i.pravatar.cc/150?img=2',
        totalDeposited: 75000,
        currentlyAllocated: 81750,
        profitLoss: 6750,
        performancePercent: 9.0,
        copyStartDate: '2023-11-20',
        status: 'active',
        markets: ['crypto', 'stocks'],
        riskScore: 7.8,
        monthlyProfit: [
          { month: 'Jan', profit: 2100 },
          { month: 'Feb', profit: 2800 },
          { month: 'Mär', profit: 1850 },
        ],
        investmentHistory: [
          { date: '2023-11-20', amount: 75000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-21', tradePair: 'ETH/USD', profit: 520 },
          { date: '2024-03-19', tradePair: 'AAPL', profit: 290 },
        ],
      },
      {
        id: '3',
        name: 'Emma Rodriguez',
        avatar: 'https://i.pravatar.cc/150?img=3',
        totalDeposited: 30000,
        currentlyAllocated: 27900,
        profitLoss: -2100,
        performancePercent: -7.0,
        copyStartDate: '2024-02-10',
        status: 'high-risk',
        markets: ['forex'],
        riskScore: 8.5,
        monthlyProfit: [
          { month: 'Feb', profit: -800 },
          { month: 'Mär', profit: -1300 },
        ],
        investmentHistory: [
          { date: '2024-02-10', amount: 30000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-20', tradePair: 'GBP/USD', profit: -180 },
          { date: '2024-03-17', tradePair: 'USD/JPY', profit: -220 },
        ],
      },
      {
        id: '4',
        name: 'David Park',
        avatar: 'https://i.pravatar.cc/150?img=4',
        totalDeposited: 100000,
        currentlyAllocated: 103000,
        profitLoss: 3000,
        performancePercent: 3.0,
        copyStartDate: '2023-09-05',
        status: 'active',
        markets: ['crypto', 'forex', 'stocks'],
        riskScore: 5.2,
        monthlyProfit: [
          { month: 'Jan', profit: 1200 },
          { month: 'Feb', profit: 900 },
          { month: 'Mär', profit: 900 },
        ],
        investmentHistory: [
          { date: '2023-09-05', amount: 100000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-21', tradePair: 'BTC/USD', profit: 430 },
          { date: '2024-03-20', tradePair: 'TSLA', profit: 310 },
        ],
      },
      {
        id: '5',
        name: 'Lisa Anderson',
        avatar: 'https://i.pravatar.cc/150?img=5',
        totalDeposited: 45000,
        currentlyAllocated: 45000,
        profitLoss: 0,
        performancePercent: 0.0,
        copyStartDate: '2024-03-15',
        status: 'paused',
        markets: ['crypto'],
        riskScore: 4.0,
        monthlyProfit: [
          { month: 'Mär', profit: 0 },
        ],
        investmentHistory: [
          { date: '2024-03-15', amount: 45000, type: 'deposit' },
        ],
        tradeSyncHistory: [],
      },
      {
        id: '6',
        name: 'James Wilson',
        avatar: 'https://i.pravatar.cc/150?img=6',
        totalDeposited: 85000,
        currentlyAllocated: 93500,
        profitLoss: 8500,
        performancePercent: 10.0,
        copyStartDate: '2023-12-01',
        status: 'active',
        markets: ['stocks', 'forex'],
        riskScore: 6.0,
        monthlyProfit: [
          { month: 'Jan', profit: 3200 },
          { month: 'Feb', profit: 2800 },
          { month: 'Mär', profit: 2500 },
        ],
        investmentHistory: [
          { date: '2023-12-01', amount: 85000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-22', tradePair: 'GOOGL', profit: 580 },
          { date: '2024-03-21', tradePair: 'EUR/GBP', profit: 420 },
        ],
      },
    ];
  }

  private getMockFollowersFA(): Follower[] {
    return [
      {
        id: '1',
        name: 'سارا جانسون',
        avatar: 'https://i.pravatar.cc/150?img=1',
        totalDeposited: 50000,
        currentlyAllocated: 52500,
        profitLoss: 2500,
        performancePercent: 5.0,
        copyStartDate: '2024-01-15',
        status: 'active',
        markets: ['crypto', 'forex'],
        riskScore: 6.5,
        monthlyProfit: [
          { month: 'ژانویه', profit: 800 },
          { month: 'فوریه', profit: 1200 },
          { month: 'مارس', profit: 500 },
        ],
        investmentHistory: [
          { date: '2024-01-15', amount: 30000, type: 'deposit' },
          { date: '2024-02-01', amount: 20000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-20', tradePair: 'BTC/USD', profit: 320 },
          { date: '2024-03-18', tradePair: 'EUR/USD', profit: 180 },
        ],
      },
      {
        id: '2',
        name: 'مایکل چن',
        avatar: 'https://i.pravatar.cc/150?img=2',
        totalDeposited: 75000,
        currentlyAllocated: 81750,
        profitLoss: 6750,
        performancePercent: 9.0,
        copyStartDate: '2023-11-20',
        status: 'active',
        markets: ['crypto', 'stocks'],
        riskScore: 7.8,
        monthlyProfit: [
          { month: 'ژانویه', profit: 2100 },
          { month: 'فوریه', profit: 2800 },
          { month: 'مارس', profit: 1850 },
        ],
        investmentHistory: [
          { date: '2023-11-20', amount: 75000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-21', tradePair: 'ETH/USD', profit: 520 },
          { date: '2024-03-19', tradePair: 'AAPL', profit: 290 },
        ],
      },
      {
        id: '3',
        name: 'اما رودریگز',
        avatar: 'https://i.pravatar.cc/150?img=3',
        totalDeposited: 30000,
        currentlyAllocated: 27900,
        profitLoss: -2100,
        performancePercent: -7.0,
        copyStartDate: '2024-02-10',
        status: 'high-risk',
        markets: ['forex'],
        riskScore: 8.5,
        monthlyProfit: [
          { month: 'فوریه', profit: -800 },
          { month: 'مارس', profit: -1300 },
        ],
        investmentHistory: [
          { date: '2024-02-10', amount: 30000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-20', tradePair: 'GBP/USD', profit: -180 },
          { date: '2024-03-17', tradePair: 'USD/JPY', profit: -220 },
        ],
      },
      {
        id: '4',
        name: 'دیوید پارک',
        avatar: 'https://i.pravatar.cc/150?img=4',
        totalDeposited: 100000,
        currentlyAllocated: 103000,
        profitLoss: 3000,
        performancePercent: 3.0,
        copyStartDate: '2023-09-05',
        status: 'active',
        markets: ['crypto', 'forex', 'stocks'],
        riskScore: 5.2,
        monthlyProfit: [
          { month: 'ژانویه', profit: 1200 },
          { month: 'فوریه', profit: 900 },
          { month: 'مارس', profit: 900 },
        ],
        investmentHistory: [
          { date: '2023-09-05', amount: 100000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-21', tradePair: 'BTC/USD', profit: 430 },
          { date: '2024-03-20', tradePair: 'TSLA', profit: 310 },
        ],
      },
      {
        id: '5',
        name: 'لیزا اندرسون',
        avatar: 'https://i.pravatar.cc/150?img=5',
        totalDeposited: 45000,
        currentlyAllocated: 45000,
        profitLoss: 0,
        performancePercent: 0.0,
        copyStartDate: '2024-03-15',
        status: 'paused',
        markets: ['crypto'],
        riskScore: 4.0,
        monthlyProfit: [
          { month: 'مارس', profit: 0 },
        ],
        investmentHistory: [
          { date: '2024-03-15', amount: 45000, type: 'deposit' },
        ],
        tradeSyncHistory: [],
      },
      {
        id: '6',
        name: 'جیمز ویلسون',
        avatar: 'https://i.pravatar.cc/150?img=6',
        totalDeposited: 85000,
        currentlyAllocated: 93500,
        profitLoss: 8500,
        performancePercent: 10.0,
        copyStartDate: '2023-12-01',
        status: 'active',
        markets: ['stocks', 'forex'],
        riskScore: 6.0,
        monthlyProfit: [
          { month: 'ژانویه', profit: 3200 },
          { month: 'فوریه', profit: 2800 },
          { month: 'مارس', profit: 2500 },
        ],
        investmentHistory: [
          { date: '2023-12-01', amount: 85000, type: 'deposit' },
        ],
        tradeSyncHistory: [
          { date: '2024-03-22', tradePair: 'GOOGL', profit: 580 },
          { date: '2024-03-21', tradePair: 'EUR/GBP', profit: 420 },
        ],
      },
    ];
  }

  private getMockAnalytics(locale: 'en' | 'de' | 'fa'): FollowersAnalytics {
    const baseAnalytics = {
      totalFollowers: 6,
      totalCapitalUnderManagement: 385000,
      totalProfit: 18650,
      averagePerformance: 4.8,
      followersGrowth: [
        { date: '2023-09', count: 1 },
        { date: '2023-10', count: 1 },
        { date: '2023-11', count: 2 },
        { date: '2023-12', count: 3 },
        { date: '2024-01', count: 4 },
        { date: '2024-02', count: 5 },
        { date: '2024-03', count: 6 },
      ],
      capitalGrowth: [
        { date: '2023-09', amount: 100000 },
        { date: '2023-10', amount: 100000 },
        { date: '2023-11', amount: 175000 },
        { date: '2023-12', amount: 260000 },
        { date: '2024-01', amount: 310000 },
        { date: '2024-02', amount: 340000 },
        { date: '2024-03', amount: 385000 },
      ],
      profitDistribution: [
        { range: '-10% to -5%', count: 1 },
        { range: '0% to 5%', count: 2 },
        { range: '5% to 10%', count: 2 },
        { range: '10%+', count: 1 },
      ],
      marketDistribution: [
        { market: locale === 'de' ? 'Krypto' : locale === 'fa' ? 'کریپتو' : 'Crypto', percentage: 45, count: 5 },
        { market: 'Forex', percentage: 35, count: 4 },
        { market: locale === 'de' ? 'Aktien' : locale === 'fa' ? 'سهام' : 'Stocks', percentage: 20, count: 3 },
      ],
    };

    return baseAnalytics;
  }
}

export const followersService = new FollowersService();
