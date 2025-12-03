import { useTranslation } from '../hooks/useTranslation';
import { TrendingUp, DollarSign, Users, Activity } from 'lucide-react';

export function InvestorDashboardView() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
            {t.dashboard.investor.title}
          </h2>
          <p className="text-[var(--text-secondary)] transition-colors duration-200">
            {t.dashboard.investor.subtitle}
          </p>
        </div>
      </div>

      {/* Stats Grid - Placeholder */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            icon: DollarSign,
            label: t.dashboard.investor.stats.totalInvested,
            value: '$0',
            change: '+0%',
            positive: true,
          },
          {
            icon: TrendingUp,
            label: t.dashboard.investor.stats.totalReturns,
            value: '$0',
            change: '+0%',
            positive: true,
          },
          {
            icon: Users,
            label: t.dashboard.investor.stats.activeTraders,
            value: '0',
            change: '+0',
            positive: true,
          },
          {
            icon: Activity,
            label: t.dashboard.investor.stats.portfolioValue,
            value: '$0',
            change: '+0%',
            positive: true,
          },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-6 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-default)] hover:border-[var(--primary-default)] transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--primary-default)]/10 flex items-center justify-center">
                  <Icon size={24} className="text-[var(--primary-default)]" />
                </div>
                <span
                  className={`text-sm ${
                    stat.positive ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-1">
                {stat.label}
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Coming Soon Section */}
      <div className="mt-12 text-center py-20">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--primary-default)]/10 mb-6">
          <TrendingUp size={40} className="text-[var(--primary-default)]" />
        </div>
        <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
          {t.dashboard.investor.comingSoon.title}
        </h3>
        <p className="text-[var(--text-secondary)] transition-colors duration-200 max-w-md mx-auto">
          {t.dashboard.investor.comingSoon.description}
        </p>
      </div>
    </div>
  );
}
