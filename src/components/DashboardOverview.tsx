import { useTranslation } from '../hooks/useTranslation';
import { useDashboard } from '../hooks/useDashboard';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';

interface DashboardOverviewProps {
  onNavigateToUpgrade?: () => void;
}

export function DashboardOverview({ onNavigateToUpgrade }: DashboardOverviewProps) {
  const { t } = useTranslation();
  const { data, isLoading } = useDashboard();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-default)]"></div>
      </div>
    );
  }

  if (!data) return null;

  const { portfolioStats, bigMovers, hasSubscription } = data;

  return (
    <div className="space-y-8">
      {/* Subscription Cards */}
      {!hasSubscription && (
        <div>
          <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-6">
            {t.dashboard.subscription.title}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Free Plan */}
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
              <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                {t.dashboard.subscription.freePlan.title}
              </h3>
              <div className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
                <span className="text-[32px] font-bold">{t.dashboard.subscription.freePlan.price}</span>
              </div>
              <ul className="space-y-3 mb-6">
                {t.dashboard.subscription.freePlan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-[var(--text-secondary)] transition-colors duration-200">
                    <span className="text-[var(--status-success)] mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                disabled
                className="w-full py-3 px-4 rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-secondary)] transition-colors duration-200 cursor-not-allowed"
              >
                {t.dashboard.subscription.freePlan.button}
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-br from-[#2262FF]/10 to-[#4A7FFF]/10 border-2 border-[#2262FF] rounded-xl p-6 transition-colors duration-200 relative">
              <div className="absolute top-4 right-4 bg-[#2262FF] text-white px-3 py-1 rounded-full text-[12px] font-semibold">
                POPULAR
              </div>
              <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                {t.dashboard.subscription.proPlan.title}
              </h3>
              <div className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
                <span className="text-[32px] font-bold">{t.dashboard.subscription.proPlan.price}</span>
              </div>
              <ul className="space-y-3 mb-6">
                {t.dashboard.subscription.proPlan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-[var(--text-secondary)] transition-colors duration-200">
                    <span className="text-[#2262FF] mt-1">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={onNavigateToUpgrade}
                className="w-full py-3 px-4 rounded-lg bg-[#2262FF] text-white hover:bg-[#366BEA] transition-all duration-200 font-semibold"
              >
                {t.dashboard.subscription.proPlan.button}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Welcome Back Section */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[var(--text-primary)] transition-colors duration-200">
            {t.dashboard.welcomeBack.title}
          </h2>
          <div className={`flex items-center gap-1 ${portfolioStats.changePercent >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
            {portfolioStats.changePercent >= 0 ? (
              <ArrowUpRight size={20} />
            ) : (
              <ArrowDownRight size={20} />
            )}
            <span className="font-semibold">{Math.abs(portfolioStats.changePercent).toFixed(1)}%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-1">
              {t.dashboard.welcomeBack.cash}
            </p>
            <p className="text-[var(--text-primary)] transition-colors duration-200 text-[24px] font-semibold">
              ${portfolioStats.cash.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-1">
              {t.dashboard.welcomeBack.holdings}
            </p>
            <p className="text-[var(--text-primary)] transition-colors duration-200 text-[24px] font-semibold">
              ${portfolioStats.holdings.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-1">
              {t.dashboard.welcomeBack.total}
            </p>
            <p className="text-[var(--text-primary)] transition-colors duration-200 text-[24px] font-semibold">
              ${portfolioStats.totalValue.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Simple Chart Visualization */}
        <div className="h-[200px] flex items-end gap-2">
          {portfolioStats.chartData.map((point, index) => {
            const maxValue = Math.max(...portfolioStats.chartData.map(p => p.value));
            const height = (point.value / maxValue) * 100;
            return (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-gradient-to-t from-[#2262FF] to-[#4A7FFF] rounded-t transition-all duration-300"
                  style={{ height: `${height}%` }}
                />
                <span className="text-[10px] text-[var(--text-tertiary)] transition-colors duration-200">
                  {point.date.split('-')[1]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Big Movers Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[var(--text-primary)] transition-colors duration-200">
            {t.dashboard.bigMovers.title}
          </h2>
          <button className="text-[#2262FF] hover:text-[#366BEA] transition-colors duration-200 text-[14px] font-semibold">
            {t.dashboard.bigMovers.viewAll} →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bigMovers.map((mover) => (
            <div
              key={mover.id}
              className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-4 transition-all duration-200 hover:border-[var(--primary-default)] cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <img
                  src={mover.avatar}
                  alt={mover.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <h3 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                    {mover.name}
                  </h3>
                  <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                    {mover.symbol}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${mover.changePercent >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                    {mover.changePercent >= 0 ? '+' : ''}{mover.changePercent.toFixed(1)}%
                  </p>
                  <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                    ${mover.currentPrice.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Mini Chart */}
              <div className="mt-4 h-12 flex items-end gap-1">
                {mover.chartData.map((value, index) => {
                  const maxValue = Math.max(...mover.chartData);
                  const height = (value / maxValue) * 100;
                  const color = mover.changePercent >= 0 ? '#10b981' : '#ef4444';
                  return (
                    <div
                      key={index}
                      className="flex-1 rounded-t transition-all duration-300"
                      style={{ 
                        height: `${height}%`,
                        backgroundColor: color,
                        opacity: 0.7,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
