export type FollowerStatus = 'active' | 'paused' | 'high-risk';
export type Market = 'crypto' | 'forex' | 'stocks' | 'all';
export type SortBy = 'startDate' | 'investment' | 'profitLoss' | 'performance';

export interface Follower {
  id: string;
  name: string;
  avatar: string;
  totalDeposited: number;
  currentlyAllocated: number;
  profitLoss: number;
  performancePercent: number;
  copyStartDate: string;
  status: FollowerStatus;
  markets: Market[];
  riskScore: number;
  monthlyProfit: {
    month: string;
    profit: number;
  }[];
  investmentHistory: {
    date: string;
    amount: number;
    type: 'deposit' | 'withdrawal';
  }[];
  tradeSyncHistory: {
    date: string;
    tradePair: string;
    profit: number;
  }[];
}

export interface FollowersAnalytics {
  totalFollowers: number;
  totalCapitalUnderManagement: number;
  totalProfit: number;
  averagePerformance: number;
  followersGrowth: {
    date: string;
    count: number;
  }[];
  capitalGrowth: {
    date: string;
    amount: number;
  }[];
  profitDistribution: {
    range: string;
    count: number;
  }[];
  marketDistribution: {
    market: string;
    percentage: number;
    count: number;
  }[];
}

export interface GetFollowersRequest {
  market?: Market;
  investmentMin?: number;
  investmentMax?: number;
  profitMin?: number;
  profitMax?: number;
  sortBy?: SortBy;
  sortOrder?: 'asc' | 'desc';
  status?: FollowerStatus;
  page?: number;
  limit?: number;
}

export interface GetFollowersResponse {
  followers: Follower[];
  total: number;
  page: number;
  totalPages: number;
  analytics: FollowersAnalytics;
}
