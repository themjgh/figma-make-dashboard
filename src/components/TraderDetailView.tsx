import { useTranslation } from '../hooks/useTranslation';
import { SignalPerformanceCard } from './SignalPerformanceCard';
import { useSignalPerformance } from '../hooks/useSignalPerformance';
import { 
  User, 
  Star, 
  Users, 
  TrendingUp,
  Shield,
  Activity,
  Bell,
  BellOff,
  Settings,
} from 'lucide-react';

interface TraderDetailViewProps {
  traderId: string;
  onNavigateToAutoTradeSettings?: () => void;
}

export function TraderDetailView({ traderId, onNavigateToAutoTradeSettings }: TraderDetailViewProps) {
  const { t } = useTranslation();
  const { data: performanceData, isLoading } = useSignalPerformance({ traderId });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-default)]"></div>
      </div>
    );
  }

  // Filter performance for this trader
  const traderPerformance = performanceData?.filter(p => p.traderId === traderId) || [];
  const trader = traderPerformance[0];

  if (!trader) {
    return (
      <div className="text-center py-20">
        <User size={64} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
        <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
          Trader not found
        </h3>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Trader Header */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-8 transition-colors duration-200">
        <div className="flex flex-col lg:flex-row gap-6">
          <img
            src={trader.traderAvatar}
            alt={trader.traderName}
            className="w-24 h-24 rounded-full"
          />
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-[var(--text-primary)] transition-colors duration-200">
                {trader.traderName}
              </h1>
              <div className="flex items-center gap-1 px-2 py-1 rounded bg-[#FFD700]/10">
                <Star size={16} className="text-[#FFD700] fill-[#FFD700]" />
                <span className="text-[#FFD700] font-semibold text-[14px]">4.8</span>
              </div>
            </div>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-4">
              Professional crypto trader with 5+ years of experience in technical analysis and market prediction.
            </p>
            
            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 mb-6">
              <div className="flex items-center gap-2">
                <Users size={20} className="text-[var(--text-tertiary)]" />
                <span className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                  1,245 Followers
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Activity size={20} className="text-[var(--text-tertiary)]" />
                <span className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                  {trader.totalSignals} Signals
                </span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={20} className="text-[var(--status-success)]" />
                <span className="text-[var(--status-success)] font-semibold">
                  {trader.successRate.toFixed(1)}% Win Rate
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={20} className="text-[var(--primary-default)]" />
                <span className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                  Medium Risk
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white transition-colors duration-200">
                <Bell size={20} />
                <span>Follow Trader</span>
              </button>
              <button 
                onClick={onNavigateToAutoTradeSettings}
                className="flex items-center gap-2 px-6 py-3 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all duration-200"
              >
                <Settings size={20} />
                <span>Auto-Trade Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Section - Using the reusable component */}
      <SignalPerformanceCard 
        performance={traderPerformance}
        showTraderTabs={false}
        selectedTraderId={traderId}
      />

      {/* Additional sections can go here */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
          <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
            Trading Style
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[var(--text-secondary)] transition-colors duration-200">
                Risk Level
              </span>
              <span className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                Medium
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[var(--text-secondary)] transition-colors duration-200">
                Avg. Hold Time
              </span>
              <span className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                2-5 days
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[var(--text-secondary)] transition-colors duration-200">
                Trading Frequency
              </span>
              <span className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                3-5 signals/week
              </span>
            </div>
          </div>
        </div>

        <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
          <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
            Preferred Markets
          </h2>
          <div className="flex flex-wrap gap-2">
            {['BTC/USDT', 'ETH/USDT', 'SOL/USDT', 'BNB/USDT', 'ADA/USDT'].map((market) => (
              <span 
                key={market}
                className="px-3 py-1.5 rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-colors duration-200 text-[14px] font-medium"
              >
                {market}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
