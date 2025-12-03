import { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Award,
  AlertTriangle,
  Activity,
  Calendar,
  User,
  BarChart3,
  ArrowRight,
  ChevronDown,
  Search,
  X,
} from 'lucide-react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Area, AreaChart } from 'recharts';
import type { SignalPerformance } from '../types/api';

interface SignalPerformanceCardProps {
  performance: SignalPerformance[];
  showTraderTabs?: boolean;
  selectedTraderId?: string;
  onTraderChange?: (traderId: string) => void;
  onViewTrader?: (traderId: string) => void;
  className?: string;
}

type TimeFrame = '7d' | '30d' | '90d' | '1y' | 'all';

const MAX_VISIBLE_TRADERS = 6; // Show "All" + top 5 traders initially

export function SignalPerformanceCard({ 
  performance, 
  showTraderTabs = true,
  selectedTraderId,
  onTraderChange,
  onViewTrader,
  className = '',
}: SignalPerformanceCardProps) {
  const { t } = useTranslation();
  const [activeTrader, setActiveTrader] = useState(
    selectedTraderId || (performance.length > 0 ? performance[0].traderId : '')
  );
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('30d');
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        setSearchQuery('');
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (performance.length === 0) {
    return (
      <div className={`bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-8 transition-colors duration-200 ${className}`}>
        <div className="text-center py-12">
          <Target size={64} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
          <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
            {t.dashboard.overview.performance.noData}
          </h3>
          <p className="text-[var(--text-secondary)] transition-colors duration-200">
            {t.dashboard.overview.performance.noDataDescription}
          </p>
        </div>
      </div>
    );
  }

  // Sort traders by performance (totalReturn) and get top performers
  const sortedTraders = [...performance].sort((a, b) => b.totalReturn - a.totalReturn);
  const topTraders = sortedTraders.slice(0, MAX_VISIBLE_TRADERS - 1); // -1 for "All" button
  const remainingTraders = sortedTraders.slice(MAX_VISIBLE_TRADERS - 1);
  
  // Filter all traders by search query
  const filteredAllTraders = sortedTraders.filter(trader =>
    trader.traderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trader.traderId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentPerformance = performance.find(p => p.traderId === activeTrader) || performance[0];
  
  // Check if active trader is in remaining traders (not in top visible)
  const isActiveTraderHidden = remainingTraders.some(t => t.traderId === activeTrader);
  
  // Filter chart data based on timeframe
  const getFilteredChartData = () => {
    const now = Date.now();
    const daysMap: Record<TimeFrame, number> = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
      '1y': 365,
      'all': 9999,
    };
    
    const days = daysMap[timeFrame];
    const cutoff = now - (days * 24 * 60 * 60 * 1000);
    
    return currentPerformance.chartData
      .filter(point => point.timestamp >= cutoff)
      .map(point => ({
        date: new Date(point.timestamp).toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric',
          ...(timeFrame === '1y' || timeFrame === 'all' ? { year: '2-digit' } : {})
        }),
        value: point.value,
        timestamp: point.timestamp,
      }));
  };

  const chartData = getFilteredChartData();
  const isPositive = currentPerformance.totalPnL > 0;
  const pnlChange = chartData.length > 1 
    ? ((chartData[chartData.length - 1].value - chartData[0].value) / chartData[0].value * 100)
    : 0;

  const handleTraderChange = (traderId: string) => {
    setActiveTrader(traderId);
    if (onTraderChange) {
      onTraderChange(traderId);
    }
  };

  const timeFrames: { value: TimeFrame; label: string }[] = [
    { value: '7d', label: '7D' },
    { value: '30d', label: '30D' },
    { value: '90d', label: '90D' },
    { value: '1y', label: '1Y' },
    { value: 'all', label: 'All' },
  ];

  const stats = [
    {
      label: t.dashboard.overview.performance.totalSignals,
      value: currentPerformance.totalSignals.toString(),
      icon: Activity,
      color: '#2262FF',
    },
    {
      label: t.dashboard.overview.performance.successRate,
      value: `${currentPerformance.successRate.toFixed(1)}%`,
      icon: Target,
      color: currentPerformance.successRate >= 70 ? '#10b981' : currentPerformance.successRate >= 50 ? '#f59e0b' : '#ef4444',
    },
    {
      label: t.dashboard.overview.performance.avgPnL,
      value: `$${currentPerformance.avgPnL.toFixed(2)}`,
      icon: BarChart3,
      color: currentPerformance.avgPnL >= 0 ? '#10b981' : '#ef4444',
    },
    {
      label: t.dashboard.overview.performance.bestTrade,
      value: `$${currentPerformance.bestTrade.toFixed(2)}`,
      icon: Award,
      color: '#10b981',
    },
    {
      label: t.dashboard.overview.performance.worstTrade,
      value: `$${currentPerformance.worstTrade.toFixed(2)}`,
      icon: AlertTriangle,
      color: '#ef4444',
    },
  ];

  return (
    <div className={`bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl transition-colors duration-200 ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-[var(--border-divider)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.overview.performance.title}
            </h2>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.overview.performance.subtitle}
            </p>
          </div>

          {/* Time Frame Selector */}
          <div className="flex items-center gap-2 p-1 bg-[var(--bg-tertiary)] rounded-lg">
            {timeFrames.map((tf) => (
              <button
                key={tf.value}
                onClick={() => setTimeFrame(tf.value)}
                className={`px-3 py-1.5 rounded-md text-[14px] font-medium transition-all duration-200 ${
                  timeFrame === tf.value
                    ? 'bg-[var(--primary-default)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>

        {/* Simulation Note */}
        <div className="flex items-center gap-2 p-3 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200">
          <Calendar size={16} className="text-[var(--status-info)]" />
          <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
            {t.dashboard.overview.performance.simulationNote}
          </p>
        </div>
      </div>

      {/* Trader Tabs */}
      {showTraderTabs && performance.length > 1 && (
        <div className="px-6 pt-4 border-b border-[var(--border-divider)] relative">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1" style={{ overflowY: 'visible' }}>
              {/* All Traders Button - Opens Dropdown */}
              <button
                ref={buttonRef}
                onClick={() => setShowDropdown(!showDropdown)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ${
                  activeTrader === 'all'
                    ? 'bg-[var(--primary-default)] text-white'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <BarChart3 size={16} />
                <span className="font-medium">{t.dashboard.overview.performance.allTraders}</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Top Traders */}
              {topTraders.map((trader) => (
                <button
                  key={trader.traderId}
                  onClick={() => handleTraderChange(trader.traderId)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ${
                    activeTrader === trader.traderId
                      ? 'bg-[var(--primary-default)] text-white'
                      : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  <img
                    src={trader.traderAvatar}
                    alt={trader.traderName}
                    className="w-6 h-6 rounded-full"
                  />
                  <span className="font-medium">{trader.traderName}</span>
                </button>
              ))}
            </div>

            {/* See More Button */}
            {onViewTrader && activeTrader !== 'all' && (
              <button
                onClick={() => onViewTrader(activeTrader)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white transition-all duration-200 whitespace-nowrap"
                title={t.dashboard.overview.performance.viewTraderProfile}
              >
                <span className="text-[14px] font-medium">{t.dashboard.overview.performance.seeMore}</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>

          {/* Dropdown Menu - All Traders */}
          {showDropdown && (
            <div 
              ref={dropdownRef}
              className="absolute left-6 top-full mt-2 w-80 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-lg shadow-xl transition-colors duration-200"
              style={{ 
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)',
                zIndex: 9999
              }}
            >
              {/* Search */}
              <div className="p-3 border-b border-[var(--border-divider)]">
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.dashboard.overview.performance.searchTraders}
                    className="w-full pl-9 pr-9 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--primary-default)] transition-colors duration-200"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>

              {/* Traders List */}
              <div className="max-h-80 overflow-y-auto">
                {/* All Traders Option */}
                <button
                  onClick={() => {
                    handleTraderChange('all');
                    setShowDropdown(false);
                    setSearchQuery('');
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-tertiary)] transition-colors duration-200 border-b border-[var(--border-divider)] ${
                    activeTrader === 'all' ? 'bg-[var(--bg-tertiary)]' : ''
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--primary-default)] flex items-center justify-center">
                    <BarChart3 size={16} className="text-white" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-[var(--text-primary)] font-medium">{t.dashboard.overview.performance.allTraders}</p>
                    <p className="text-[14px] text-[var(--text-secondary)]">
                      {t.dashboard.overview.performance.viewAllPerformance}
                    </p>
                  </div>
                  {activeTrader === 'all' && (
                    <div className="w-2 h-2 rounded-full bg-[var(--primary-default)]" />
                  )}
                </button>

                {/* Individual Traders */}
                {filteredAllTraders.length > 0 ? (
                  filteredAllTraders.map((trader) => (
                    <button
                      key={trader.traderId}
                      onClick={() => {
                        handleTraderChange(trader.traderId);
                        setShowDropdown(false);
                        setSearchQuery('');
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-tertiary)] transition-colors duration-200 ${
                        activeTrader === trader.traderId ? 'bg-[var(--bg-tertiary)]' : ''
                      }`}
                    >
                      <img
                        src={trader.traderAvatar}
                        alt={trader.traderName}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="flex-1 text-left">
                        <p className="text-[var(--text-primary)] font-medium">{trader.traderName}</p>
                        <p className={`text-[14px] ${trader.totalReturn >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                          {trader.totalReturn >= 0 ? '+' : ''}{trader.totalReturn.toFixed(1)}% Return
                        </p>
                      </div>
                      {activeTrader === trader.traderId && (
                        <div className="w-2 h-2 rounded-full bg-[var(--primary-default)]" />
                      )}
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-8 text-center text-[var(--text-secondary)]">
                    {t.dashboard.overview.performance.noTradersFound}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Current Trader Info */}
      {!showTraderTabs && (
        <div className="px-6 pt-4">
          <div className="flex items-center justify-between gap-3 p-4 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200">
            <div className="flex items-center gap-3">
              <img
                src={currentPerformance.traderAvatar}
                alt={currentPerformance.traderName}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <h3 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold mb-1">
                  {currentPerformance.traderName}
                </h3>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                  {currentPerformance.totalSignals} signals • {currentPerformance.successRate.toFixed(1)}% success rate
                </p>
              </div>
            </div>
            {onViewTrader && (
              <button
                onClick={() => onViewTrader(currentPerformance.traderId)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white transition-all duration-200"
                title={t.dashboard.overview.performance.viewTraderProfile}
              >
                <span className="text-[14px] font-medium">{t.dashboard.overview.performance.seeMore}</span>
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="px-6 py-6">
        <div className="mb-4">
          <div className="flex items-baseline gap-3">
            <h3 className={`text-[32px] font-bold ${isPositive ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
              {isPositive ? '+' : ''}${currentPerformance.totalPnL.toLocaleString()}
            </h3>
            <span className={`text-[16px] font-semibold ${pnlChange >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
              {pnlChange >= 0 ? '+' : ''}{pnlChange.toFixed(2)}%
            </span>
          </div>
          <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mt-1">
            {t.dashboard.overview.performance.totalPnL} • {timeFrame.toUpperCase()}
          </p>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorPnL" x1="0" y1="0" x2="0" y2="1">
                <stop 
                  offset="0%" 
                  stopColor={isPositive ? '#10b981' : '#ef4444'} 
                  stopOpacity={0.3} 
                />
                <stop 
                  offset="100%" 
                  stopColor={isPositive ? '#10b981' : '#ef4444'} 
                  stopOpacity={0.01} 
                />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="var(--border-default)" 
              vertical={false}
            />
            <XAxis 
              dataKey="date" 
              stroke="var(--text-tertiary)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="var(--text-tertiary)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: '8px',
                color: 'var(--text-primary)',
              }}
              formatter={(value: number) => [`$${value.toFixed(2)}`, 'P&L']}
              labelStyle={{ color: 'var(--text-secondary)' }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={isPositive ? '#10b981' : '#ef4444'}
              strokeWidth={3}
              fill="url(#colorPnL)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="p-4 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] transition-all duration-200"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <Icon size={16} style={{ color: stat.color }} />
                  </div>
                </div>
                <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px] mb-1">
                  {stat.label}
                </p>
                <p className="text-[var(--text-primary)] transition-colors duration-200 text-[18px] font-bold">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Win/Loss Breakdown */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-[var(--status-success)]/10 border border-[var(--status-success)]/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={20} className="text-[var(--status-success)]" />
              <h4 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                Successful Signals
              </h4>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[24px] font-bold text-[var(--status-success)]">
                {currentPerformance.successfulSignals}
              </span>
              <span className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                of {currentPerformance.totalSignals}
              </span>
            </div>
            <div className="mt-2 w-full bg-[var(--bg-tertiary)] rounded-full h-2">
              <div 
                className="bg-[var(--status-success)] rounded-full h-2 transition-all duration-500"
                style={{ width: `${currentPerformance.successRate}%` }}
              />
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[var(--status-error)]/10 border border-[var(--status-error)]/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown size={20} className="text-[var(--status-error)]" />
              <h4 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                Failed Signals
              </h4>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[24px] font-bold text-[var(--status-error)]">
                {currentPerformance.totalSignals - currentPerformance.successfulSignals}
              </span>
              <span className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                of {currentPerformance.totalSignals}
              </span>
            </div>
            <div className="mt-2 w-full bg-[var(--bg-tertiary)] rounded-full h-2">
              <div 
                className="bg-[var(--status-error)] rounded-full h-2 transition-all duration-500"
                style={{ width: `${100 - currentPerformance.successRate}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
