import { useTranslation } from '../hooks/useTranslation';
import { useDashboardOverview } from '../hooks/useDashboardOverview';
import { useAccounts } from '../hooks/useAccounts';
import { useSignals } from '../hooks/useSignals';
import { useSignalPerformance } from '../hooks/useSignalPerformance';
import { 
  Wallet, 
  Users, 
  TrendingUp, 
  Activity,
  Plus,
  ExternalLink,
  ChevronRight,
  Award,
  Settings,
} from 'lucide-react';
import { SignalPerformanceCard } from './SignalPerformanceCard';

interface DashboardViewProps {
  onViewTrader?: (traderId: string) => void;
}

export function DashboardView({ onViewTrader }: DashboardViewProps) {
  const { t } = useTranslation();
  const { data: overview, isLoading: overviewLoading } = useDashboardOverview();
  const { data: accountsData, isLoading: accountsLoading } = useAccounts();
  const { data: signalsData, isLoading: signalsLoading } = useSignals();
  const { data: performanceData, isLoading: performanceLoading } = useSignalPerformance();

  if (overviewLoading || accountsLoading || signalsLoading || performanceLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-default)]"></div>
      </div>
    );
  }

  const stats = [
    {
      label: t.dashboard.overview.stats.connectedAccounts,
      value: overview?.connectedAccounts.toString() || '0',
      icon: Wallet,
      color: '#2262FF',
      change: null,
    },
    {
      label: t.dashboard.overview.stats.followingTraders,
      value: overview?.followingTraders.toString() || '0',
      icon: Users,
      color: '#f59e0b',
      change: null,
    },
    {
      label: t.dashboard.overview.stats.activeSignals,
      value: overview?.activeSignals.toString() || '0',
      icon: Activity,
      color: '#8b5cf6',
      change: null,
    },
    {
      label: t.dashboard.overview.stats.simulatedPnL,
      value: `$${overview?.simulatedPnL.toLocaleString() || '0'}`,
      icon: TrendingUp,
      color: overview && overview.simulatedPnL > 0 ? '#10b981' : '#ef4444',
      change: overview?.simulatedPnLPercent,
    },
  ];

  const accounts = accountsData?.accounts || [];
  const signals = signalsData?.signals || [];
  const performance = performanceData || [];
  const recentSignals = signals.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
          {t.dashboard.overview.title}
        </h1>
        <p className="text-[var(--text-secondary)] transition-colors duration-200">
          {t.dashboard.overview.subtitle}
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-all duration-200 hover:border-[var(--primary-default)]"
            >
              <div className="flex items-center justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <Icon size={24} style={{ color: stat.color }} />
                </div>
                {stat.change !== null && (
                  <span className={`text-[14px] font-semibold ${stat.change >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                    {stat.change >= 0 ? '+' : ''}{stat.change}%
                  </span>
                )}
              </div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[14px] mb-1">
                {stat.label}
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200 text-[28px] font-bold">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Signal Performance - Full Width */}
      <SignalPerformanceCard 
        performance={performance}
        showTraderTabs={true}
        onViewTrader={onViewTrader}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Accounts & Signals */}
        <div className="lg:col-span-2 space-y-8">
          {/* Trading Accounts */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
                  {t.dashboard.overview.accounts.title}
                </h2>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                  {t.dashboard.overview.accounts.subtitle}
                </p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)] transition-colors duration-200">
                <Plus size={16} />
                <span>{t.dashboard.overview.accounts.addAccount}</span>
              </button>
            </div>

            {accounts.length === 0 ? (
              <div className="text-center py-8">
                <Wallet size={48} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
                <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                  {t.dashboard.overview.accounts.noAccounts}
                </h3>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                  {t.dashboard.overview.accounts.noAccountsDescription}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {accounts.map((account) => (
                  <div
                    key={account.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] transition-all duration-200"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[var(--bg-tertiary)] flex items-center justify-center">
                        <Wallet size={20} className="text-[var(--primary-default)]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                            {account.name}
                          </h3>
                          <span className={`px-2 py-0.5 rounded text-[12px] font-semibold ${
                            account.status === 'active' 
                              ? 'bg-[var(--status-success)]/10 text-[var(--status-success)]'
                              : account.status === 'error'
                              ? 'bg-[var(--status-error)]/10 text-[var(--status-error)]'
                              : 'bg-[var(--text-tertiary)]/10 text-[var(--text-tertiary)]'
                          }`}>
                            {account.status === 'active' ? t.dashboard.overview.accounts.active :
                             account.status === 'inactive' ? t.dashboard.overview.accounts.inactive :
                             t.dashboard.overview.accounts.error}
                          </span>
                        </div>
                        <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                          {account.exchange} • {account.type.charAt(0).toUpperCase() + account.type.slice(1)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[var(--text-primary)] transition-colors duration-200 font-semibold mb-1">
                        {account.balance.toLocaleString()} {account.currency}
                      </p>
                      <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px]">
                        {t.dashboard.overview.accounts.autoTrade}: {account.autoTradeEnabled ? '✓' : '✗'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Signals */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
                  {t.dashboard.overview.signals.title}
                </h2>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                  {t.dashboard.overview.signals.subtitle}
                </p>
              </div>
              <button className="flex items-center gap-2 text-[var(--primary-default)] hover:text-[var(--primary-hover)] transition-colors duration-200">
                <span>{t.dashboard.overview.signals.viewAll}</span>
                <ChevronRight size={16} />
              </button>
            </div>

            {recentSignals.length === 0 ? (
              <div className="text-center py-8">
                <Activity size={48} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
                <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                  {t.dashboard.overview.signals.noSignals}
                </h3>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                  {t.dashboard.overview.signals.noSignalsDescription}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentSignals.map((signal) => (
                  <div
                    key={signal.id}
                    className="group flex items-center justify-between p-4 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] transition-all duration-200 cursor-pointer"
                    onClick={() => onViewTrader?.(signal.traderId)}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <img
                        src={signal.traderAvatar}
                        alt={signal.traderName}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold group-hover:text-[var(--primary-default)]">
                            {signal.symbol}
                          </h4>
                          <span className={`px-2 py-0.5 rounded text-[12px] font-semibold ${
                            signal.side === 'buy'
                              ? 'bg-[var(--status-success)]/10 text-[var(--status-success)]'
                              : 'bg-[var(--status-error)]/10 text-[var(--status-error)]'
                          }`}>
                            {signal.side === 'buy' ? t.dashboard.overview.signals.buy : t.dashboard.overview.signals.sell}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[12px] font-semibold ${
                            signal.status === 'active' ? 'bg-[var(--primary-default)]/10 text-[var(--primary-default)]' :
                            signal.status === 'executed' ? 'bg-[var(--status-success)]/10 text-[var(--status-success)]' :
                            'bg-[var(--text-tertiary)]/10 text-[var(--text-tertiary)]'
                          }`}>
                            {t.dashboard.overview.signals.status[signal.status]}
                          </span>
                        </div>
                        <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                          {signal.traderName} • {t.dashboard.overview.signals.entry}: ${signal.entryPrice.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    {signal.pnl !== undefined && (
                      <div className="text-right">
                        <p className={`font-semibold ${signal.pnl >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                          {signal.pnl >= 0 ? '+' : ''}${signal.pnl.toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Quick Actions */}
        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
              {t.dashboard.overview.quickActions.title}
            </h2>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] hover:bg-[var(--bg-tertiary)] transition-all duration-200">
                <div className="flex items-center gap-3">
                  <Wallet size={20} className="text-[var(--primary-default)]" />
                  <span className="text-[var(--text-primary)] transition-colors duration-200">
                    {t.dashboard.overview.quickActions.connectAccount}
                  </span>
                </div>
                <ExternalLink size={16} className="text-[var(--text-tertiary)]" />
              </button>

              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] hover:bg-[var(--bg-tertiary)] transition-all duration-200">
                <div className="flex items-center gap-3">
                  <Users size={20} className="text-[var(--primary-default)]" />
                  <span className="text-[var(--text-primary)] transition-colors duration-200">
                    {t.dashboard.overview.quickActions.findTraders}
                  </span>
                </div>
                <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] hover:bg-[var(--bg-tertiary)] transition-all duration-200">
                <div className="flex items-center gap-3">
                  <Activity size={20} className="text-[var(--primary-default)]" />
                  <span className="text-[var(--text-primary)] transition-colors duration-200">
                    {t.dashboard.overview.quickActions.viewSignals}
                  </span>
                </div>
                <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] hover:bg-[var(--bg-tertiary)] transition-all duration-200">
                <div className="flex items-center gap-3">
                  <Award size={20} className="text-[var(--primary-default)]" />
                  <span className="text-[var(--text-primary)] transition-colors duration-200">
                    {t.dashboard.overview.quickActions.manageSubs}
                  </span>
                </div>
                <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
