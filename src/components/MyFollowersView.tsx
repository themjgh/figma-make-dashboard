import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useFollowers } from '../hooks/useFollowers';
import {
  UserPlus,
  Download,
  SlidersHorizontal,
  ChevronDown,
  Eye,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { GetFollowersRequest, Market, SortBy, FollowerStatus } from '../types/followers';
import { FollowerDetailDrawer } from './FollowerDetailDrawer';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export function MyFollowersView() {
  const { t } = useTranslation();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFollowerId, setSelectedFollowerId] = useState<string | null>(null);
  const [filters, setFilters] = useState<GetFollowersRequest>({
    market: 'all',
    sortBy: 'startDate',
    sortOrder: 'desc',
  });

  const { data, isLoading } = useFollowers(filters);

  const handleExportCSV = () => {
    if (!data?.followers) return;

    const headers = [
      'Name',
      'Total Deposited',
      'Currently Allocated',
      'Profit/Loss',
      'Performance %',
      'Copy Start Date',
      'Status',
    ];

    const rows = data.followers.map(f => [
      f.name,
      f.totalDeposited,
      f.currentlyAllocated,
      f.profitLoss,
      f.performancePercent,
      f.copyStartDate,
      f.status,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `followers_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const chartColors = ['#366bea', '#7c3aed', '#10b981', '#f59e0b'];

  if (isLoading) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-default)]"></div>
        </div>
      </div>
    );
  }

  if (!data || data.followers.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
            {t.dashboard.myFollowers.title}
          </h1>
          <p className="text-[var(--text-secondary)] transition-colors duration-200">
            {t.dashboard.myFollowers.subtitle}
          </p>
        </div>

        <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-12 transition-colors duration-200">
          <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-[var(--bg-tertiary)] flex items-center justify-center mb-4 transition-colors duration-200">
              <UserPlus size={32} className="text-[var(--text-tertiary)]" />
            </div>
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
              {t.dashboard.myFollowers.emptyState.title}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200">
              {t.dashboard.myFollowers.emptyState.description}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const { followers, analytics } = data;

  return (
    <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
              {t.dashboard.myFollowers.title}
            </h1>
            <p className="text-[var(--text-secondary)] transition-colors duration-200">
              {t.dashboard.myFollowers.subtitle}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors duration-200 flex items-center gap-2"
            >
              <Download size={20} />
              {t.dashboard.myFollowers.buttons.exportCSV}
            </button>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 rounded-lg bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)] transition-colors duration-200 flex items-center gap-2"
            >
              <SlidersHorizontal size={20} />
              {t.dashboard.myFollowers.buttons.sortFilter}
            </button>
          </div>
        </div>

        {/* Filters Bar */}
        {showFilters && (
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 mb-6 transition-colors duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Market Filter */}
              <div>
                <label className="block text-[var(--text-secondary)] transition-colors duration-200 text-sm mb-2">
                  {t.dashboard.myFollowers.filters.market}
                </label>
                <select
                  value={filters.market || 'all'}
                  onChange={(e) => setFilters({ ...filters, market: e.target.value as Market })}
                  className="w-full px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-200"
                >
                  <option value="all">{t.dashboard.myFollowers.filters.allMarkets}</option>
                  <option value="crypto">{t.dashboard.myFollowers.filters.crypto}</option>
                  <option value="forex">{t.dashboard.myFollowers.filters.forex}</option>
                  <option value="stocks">{t.dashboard.myFollowers.filters.stocks}</option>
                </select>
              </div>

              {/* Sort By */}
              <div>
                <label className="block text-[var(--text-secondary)] transition-colors duration-200 text-sm mb-2">
                  {t.dashboard.myFollowers.filters.sortBy}
                </label>
                <select
                  value={filters.sortBy || 'startDate'}
                  onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as SortBy })}
                  className="w-full px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-200"
                >
                  <option value="startDate">{t.dashboard.myFollowers.filters.startDate}</option>
                  <option value="investment">{t.dashboard.myFollowers.filters.investment}</option>
                  <option value="profitLoss">{t.dashboard.myFollowers.filters.profitLoss}</option>
                  <option value="performance">{t.dashboard.myFollowers.filters.performance}</option>
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-[var(--text-secondary)] transition-colors duration-200 text-sm mb-2">
                  {t.dashboard.myFollowers.filters.status}
                </label>
                <select
                  value={filters.status || ''}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value as FollowerStatus || undefined })}
                  className="w-full px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-200"
                >
                  <option value="">{t.dashboard.myFollowers.filters.allStatus}</option>
                  <option value="active">{t.dashboard.myFollowers.filters.active}</option>
                  <option value="paused">{t.dashboard.myFollowers.filters.paused}</option>
                  <option value="high-risk">{t.dashboard.myFollowers.filters.highRisk}</option>
                </select>
              </div>

              {/* Clear Button */}
              <div className="flex items-end">
                <button
                  onClick={() => setFilters({ market: 'all', sortBy: 'startDate', sortOrder: 'desc' })}
                  className="w-full px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors duration-200"
                >
                  {t.dashboard.myFollowers.filters.clear}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20 rounded-2xl p-6 transition-colors duration-200">
          <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-2">
            {t.dashboard.myFollowers.analytics.totalFollowers}
          </p>
          <p className="text-[var(--text-primary)] transition-colors duration-200 text-3xl">
            {analytics.totalFollowers}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-2xl p-6 transition-colors duration-200">
          <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-2">
            {t.dashboard.myFollowers.analytics.totalCapital}
          </p>
          <p className="text-[var(--text-primary)] transition-colors duration-200 text-3xl">
            €{(analytics.totalCapitalUnderManagement / 1000).toFixed(0)}K
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/20 rounded-2xl p-6 transition-colors duration-200">
          <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-2">
            {t.dashboard.myFollowers.analytics.totalProfit}
          </p>
          <p className="text-[var(--status-success)] text-3xl">
            +€{analytics.totalProfit.toLocaleString()}
          </p>
        </div>

        <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20 rounded-2xl p-6 transition-colors duration-200">
          <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-2">
            {t.dashboard.myFollowers.analytics.avgPerformance}
          </p>
          <p className="text-[var(--text-primary)] transition-colors duration-200 text-3xl">
            +{analytics.averagePerformance.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Followers Growth */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
          <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
            {t.dashboard.myFollowers.analytics.followersGrowth}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={analytics.followersGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
              <XAxis dataKey="date" stroke="var(--text-tertiary)" />
              <YAxis stroke="var(--text-tertiary)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  borderRadius: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke={chartColors[0]}
                strokeWidth={3}
                dot={{ fill: chartColors[0], r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Capital Under Management */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
          <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
            {t.dashboard.myFollowers.analytics.capitalManagement}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={analytics.capitalGrowth}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors[1]} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={chartColors[1]} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
              <XAxis dataKey="date" stroke="var(--text-tertiary)" />
              <YAxis stroke="var(--text-tertiary)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  borderRadius: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="amount"
                stroke={chartColors[1]}
                strokeWidth={3}
                fill="url(#colorAmount)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Profit Distribution */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
          <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
            {t.dashboard.myFollowers.analytics.profitDistribution}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={analytics.profitDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
              <XAxis dataKey="range" stroke="var(--text-tertiary)" />
              <YAxis stroke="var(--text-tertiary)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  borderRadius: '12px',
                }}
              />
              <Bar dataKey="count" fill={chartColors[2]} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Market Distribution */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
          <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
            {t.dashboard.myFollowers.analytics.marketDistribution}
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={analytics.marketDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.market} ${entry.percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="percentage"
              >
                {analytics.marketDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-default)',
                  borderRadius: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Followers Table */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl overflow-hidden transition-colors duration-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--bg-tertiary)] border-b border-[var(--border-divider)] transition-colors duration-200">
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.follower}
                </th>
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.deposited}
                </th>
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.allocated}
                </th>
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.profitLoss}
                </th>
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.performance}
                </th>
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.startDate}
                </th>
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.status}
                </th>
                <th className="text-left px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.actions}
                </th>
              </tr>
            </thead>
            <tbody>
              {followers.map((follower, index) => (
                <tr
                  key={follower.id}
                  className={`border-b border-[var(--border-divider)] transition-colors duration-200 hover:bg-[var(--bg-tertiary)] ${
                    index % 2 === 0 ? 'bg-[var(--bg-secondary)]' : 'bg-[var(--bg-primary)]'
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={follower.avatar}
                        alt={follower.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <span className="text-[var(--text-primary)] transition-colors duration-200">
                        {follower.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--text-primary)] transition-colors duration-200">
                    €{follower.totalDeposited.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-[var(--text-primary)] transition-colors duration-200">
                    €{follower.currentlyAllocated.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {follower.profitLoss >= 0 ? (
                        <TrendingUp size={16} className="text-[var(--status-success)]" />
                      ) : (
                        <TrendingDown size={16} className="text-[var(--status-error)]" />
                      )}
                      <span className={follower.profitLoss >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}>
                        {follower.profitLoss >= 0 ? '+' : ''}€{follower.profitLoss.toLocaleString()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-[var(--bg-tertiary)] rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-full ${
                            follower.performancePercent >= 0 ? 'bg-[var(--status-success)]' : 'bg-[var(--status-error)]'
                          }`}
                          style={{ width: `${Math.min(Math.abs(follower.performancePercent) * 10, 100)}%` }}
                        />
                      </div>
                      <span className={follower.performancePercent >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}>
                        {follower.performancePercent >= 0 ? '+' : ''}{follower.performancePercent.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--text-secondary)] transition-colors duration-200">
                    {new Date(follower.copyStartDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        follower.status === 'active'
                          ? 'bg-[var(--status-success)]/10 text-[var(--status-success)]'
                          : follower.status === 'paused'
                          ? 'bg-[var(--text-tertiary)]/10 text-[var(--text-tertiary)]'
                          : 'bg-[var(--status-error)]/10 text-[var(--status-error)]'
                      }`}
                    >
                      {follower.status === 'active'
                        ? t.dashboard.myFollowers.filters.active
                        : follower.status === 'paused'
                        ? t.dashboard.myFollowers.filters.paused
                        : t.dashboard.myFollowers.filters.highRisk}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => setSelectedFollowerId(follower.id)}
                      className="px-4 py-2 rounded-lg bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)] transition-colors duration-200 flex items-center gap-2"
                    >
                      <Eye size={16} />
                      {t.dashboard.myFollowers.table.details}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Follower Detail Drawer */}
      {selectedFollowerId && (
        <FollowerDetailDrawer
          followerId={selectedFollowerId}
          onClose={() => setSelectedFollowerId(null)}
        />
      )}
    </div>
  );
}
