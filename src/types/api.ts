// API Response Types
export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
}

// Trader Types
export interface Trader {
  id: string;
  name: string;
  username: string;
  avatar: string;
  return12M: number;
  followers: number;
  totalTrades: number;
  winRate: number;
  riskScore: number;
  chartData: ChartDataPoint[];
}

export interface ChartDataPoint {
  timestamp: number;
  value: number;
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'tech' | 'account';
}

// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

// Pricing Plan Types
export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  isPopular: boolean;
  badge?: string;
}

export interface GetPricingPlansResponse {
  plans: PricingPlan[];
}

// Request Types
export interface GetTradersRequest {
  page?: number;
  limit?: number;
  sortBy?: 'return' | 'followers' | 'winRate';
  order?: 'asc' | 'desc';
}

export interface GetFAQsRequest {
  category?: string;
}

export interface CopyTraderRequest {
  traderId: string;
  amount: number;
  stopLoss?: number;
  takeProfit?: number;
}

// Response Types
export interface GetTradersResponse {
  traders: Trader[];
  total: number;
  page: number;
  totalPages: number;
}

export interface GetFAQsResponse {
  faqs: FAQ[];
}

export interface CopyTraderResponse {
  success: boolean;
  copyId: string;
  message: string;
}

// Auth Types
export interface LoginRequest {
  email: string;
  password?: string;
}

export interface LoginWithGoogleRequest {
  idToken: string;
}

export interface SignUpRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Questionnaire Types
export type UserRole = 'provider' | 'receiver' | 'both';
export type TradingExperience = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type TradingGoal = 'income' | 'growth' | 'learning' | 'diversification';

export interface QuestionnaireAnswers {
  role: UserRole | null;
  experience: TradingExperience | null;
  goal: TradingGoal | null;
}

export interface SubmitQuestionnaireRequest {
  userId: string;
  answers: QuestionnaireAnswers;
}

export interface QuestionnaireResponse {
  success: boolean;
  message: string;
}

// Dashboard Types
export interface PortfolioStats {
  cash: number;
  holdings: number;
  totalValue: number;
  changePercent: number;
  chartData: PortfolioChartPoint[];
}

export interface PortfolioChartPoint {
  date: string;
  value: number;
}

export interface BigMover {
  id: string;
  name: string;
  symbol: string;
  avatar: string;
  changePercent: number;
  currentPrice: number;
  chartData: number[];
}

export interface DashboardData {
  portfolioStats: PortfolioStats;
  bigMovers: BigMover[];
  hasSubscription: boolean;
}

export interface GetDashboardResponse {
  data: DashboardData;
}

// Trading Account Types
export interface TradingAccount {
  id: string;
  name: string;
  exchange: string;
  type: 'spot' | 'futures' | 'margin';
  balance: number;
  currency: string;
  connectedAt: string;
  status: 'active' | 'inactive' | 'error';
  autoTradeEnabled: boolean;
}

export interface OpenOrder {
  id: string;
  accountId: string;
  symbol: string;
  side: 'buy' | 'sell';
  type: 'market' | 'limit' | 'stop';
  amount: number;
  price: number;
  status: 'pending' | 'partial' | 'filled' | 'cancelled';
  createdAt: string;
}

export interface TradeHistory {
  id: string;
  accountId: string;
  symbol: string;
  side: 'buy' | 'sell';
  amount: number;
  price: number;
  pnl: number;
  traderId?: string;
  traderName?: string;
  executedAt: string;
}

// Signal Types
export type SignalType = 'BUY_LONG' | 'SELL_SHORT' | 'BUY' | 'SELL';
export type SignalStatus = 'ready_to_enter' | 'missed_entry' | 'hit_tp' | 'hit_sl' | 'active_trade' | 'cancelled';
export type AccuracyBadge = 'high' | 'medium' | 'low';
export type Market = 'crypto' | 'forex' | 'stocks' | 'commodities';
export type Timeframe = '1m' | '5m' | '15m' | '30m' | '1h' | '4h' | '1d' | '1w';

export interface Signal {
  id: string;
  traderId: string;
  traderName: string;
  traderUsername: string;
  traderAvatar: string;
  traderAccuracy: AccuracyBadge;
  symbol: string; // e.g., 'DOT/USDT'
  market: Market;
  signalType: SignalType;
  entryPrice: number;
  tp1?: number;
  tp2?: number;
  tp3?: number;
  tp4?: number;
  stopLoss: number;
  status: SignalStatus;
  createdAt: string; // ISO string
  timeframe?: Timeframe;
  tags: string[]; // e.g., ['Day Trade', 'Trending', 'Fibonacci']
  riskReward: number; // R/R ratio
  confidence?: number;
  executedAt?: string;
  executedPrice?: number;
  pnl?: number;
}

export interface SignalPerformance {
  traderId: string;
  traderName: string;
  traderAvatar: string;
  totalSignals: number;
  successfulSignals: number;
  successRate: number;
  totalReturn: number; // Percentage return
  totalPnL: number;
  avgPnL: number;
  bestTrade: number;
  worstTrade: number;
  chartData: ChartDataPoint[];
}

export interface DashboardOverview {
  connectedAccounts: number;
  followingTraders: number;
  activeSignals: number;
  simulatedPnL: number;
  simulatedPnLPercent: number;
  realizedPnL?: number;
  totalAccountBalance: number;
}

// Request/Response Types
export interface GetAccountsResponse {
  accounts: TradingAccount[];
}

export interface GetSignalsRequest {
  page?: number;
  limit?: number;
  market?: Market;
  symbol?: string;
  signalType?: SignalType;
  timeframe?: Timeframe;
  status?: SignalStatus;
  traderId?: string;
  sortBy?: 'createdAt' | 'riskReward' | 'confidence';
  order?: 'asc' | 'desc';
  tab?: 'all' | 'following' | 'bookmarked';
}

export interface GetSignalsResponse {
  signals: Signal[];
  total: number;
  page: number;
  totalPages: number;
}

export interface GetSignalPerformanceResponse {
  performance: SignalPerformance[];
}

export interface SignalDetail extends Signal {
  description?: string;
  analysis?: string;
  traderFollowers: number;
  traderWinRate: number;
  traderRiskScore: number;
  traderTotalTrades: number;
  traderReturn12M: number;
  relatedSignals?: Signal[];
  priceHistory?: ChartDataPoint[];
}

export interface GetSignalDetailResponse {
  signal: SignalDetail;
}

export interface GetOpenOrdersResponse {
  orders: OpenOrder[];
  total: number;
}

export interface GetTradeHistoryResponse {
  trades: TradeHistory[];
  total: number;
}

export interface CancelOrderRequest {
  accountId: string;
  orderId: string;
}

export interface CancelOrderResponse {
  success: boolean;
  message: string;
}

// Auto-Trade Settings Types
export type PositionSizeType = 'fixed' | 'percentage' | 'risk_based';
export type RiskManagementStrategy = 'conservative' | 'moderate' | 'aggressive';

export interface AutoTradeSettings {
  id: string;
  userId: string;
  accountId: string;
  enabled: boolean;
  // Position Sizing
  positionSizeType: PositionSizeType;
  fixedAmount?: number; // Fixed amount in account currency
  percentageOfBalance?: number; // Percentage of account balance (1-100)
  riskPercentage?: number; // Risk percentage per trade (0.5-5)
  // Risk Management
  maxOpenTrades: number; // Max concurrent trades (1-20)
  maxDailyTrades: number; // Max trades per day (1-50)
  maxDrawdownPercent: number; // Stop auto-trade if drawdown exceeds (5-50%)
  stopLossMultiplier: number; // Adjust signal SL (0.5-2.0)
  takeProfitMultiplier: number; // Adjust signal TP (0.5-2.0)
  // Filters
  minRiskReward?: number; // Minimum R/R ratio (e.g., 1.5)
  minConfidence?: number; // Minimum confidence score (0-100)
  allowedMarkets: Market[]; // Allowed markets
  excludedMarkets: Market[]; // Excluded markets
  allowedSignalTypes: SignalType[]; // Allowed signal types
  maxSlippagePercent: number; // Max acceptable slippage (0.1-5%)
  // Trader Filters
  followSpecificTraders: boolean; // Only auto-trade from followed traders
  minTraderWinRate?: number; // Min trader win rate (0-100)
  minTraderFollowers?: number; // Min trader followers
  // Advanced Settings
  useTrailingStop: boolean;
  trailingStopPercent?: number;
  partialTakeProfits: boolean; // Close positions at multiple TP levels
  reinvestProfits: boolean; // Add profits to position sizing
  // Metadata
  createdAt: string;
  updatedAt: string;
}

export interface GetAutoTradeSettingsResponse {
  settings: AutoTradeSettings | null;
}

export interface UpdateAutoTradeSettingsRequest {
  accountId: string;
  enabled: boolean;
  positionSizeType: PositionSizeType;
  fixedAmount?: number;
  percentageOfBalance?: number;
  riskPercentage?: number;
  maxOpenTrades: number;
  maxDailyTrades: number;
  maxDrawdownPercent: number;
  stopLossMultiplier: number;
  takeProfitMultiplier: number;
  minRiskReward?: number;
  minConfidence?: number;
  allowedMarkets: Market[];
  excludedMarkets: Market[];
  allowedSignalTypes: SignalType[];
  maxSlippagePercent: number;
  followSpecificTraders: boolean;
  minTraderWinRate?: number;
  minTraderFollowers?: number;
  useTrailingStop: boolean;
  trailingStopPercent?: number;
  partialTakeProfits: boolean;
  reinvestProfits: boolean;
}

export interface UpdateAutoTradeSettingsResponse {
  success: boolean;
  settings: AutoTradeSettings;
  message: string;
}
