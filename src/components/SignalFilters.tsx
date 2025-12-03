import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { ChevronDown, Search, X } from 'lucide-react';
import type { Market, SignalType, Timeframe, SignalStatus } from '../types/api';

export interface FilterValues {
  market?: Market;
  symbol?: string;
  signalType?: SignalType;
  timeframe?: Timeframe;
  status?: SignalStatus;
  traderId?: string;
  sortBy?: 'createdAt' | 'riskReward' | 'confidence';
  order?: 'asc' | 'desc';
}

interface SignalFiltersProps {
  filters: FilterValues;
  onFiltersChange: (filters: FilterValues) => void;
}

export function SignalFilters({ filters, onFiltersChange }: SignalFiltersProps) {
  const { t } = useTranslation();
  const [localFilters, setLocalFilters] = useState<FilterValues>(filters);
  const [symbolSearch, setSymbolSearch] = useState('');

  const markets: { value: Market | undefined; label: string }[] = [
    { value: undefined, label: t.dashboard.feed.markets.all },
    { value: 'crypto', label: t.dashboard.feed.markets.crypto },
    { value: 'forex', label: t.dashboard.feed.markets.forex },
    { value: 'stocks', label: t.dashboard.feed.markets.stocks },
    { value: 'commodities', label: t.dashboard.feed.markets.commodities },
  ];

  const signalTypes: { value: SignalType | undefined; label: string }[] = [
    { value: undefined, label: t.dashboard.feed.signalTypes.all },
    { value: 'BUY_LONG', label: t.dashboard.feed.signalTypes.buy_long },
    { value: 'SELL_SHORT', label: t.dashboard.feed.signalTypes.sell_short },
    { value: 'BUY', label: t.dashboard.feed.signalTypes.buy },
    { value: 'SELL', label: t.dashboard.feed.signalTypes.sell },
  ];

  const timeframes: { value: Timeframe | undefined; label: string }[] = [
    { value: undefined, label: t.dashboard.feed.timeframes.all },
    { value: '1m', label: t.dashboard.feed.timeframes['1m'] },
    { value: '5m', label: t.dashboard.feed.timeframes['5m'] },
    { value: '15m', label: t.dashboard.feed.timeframes['15m'] },
    { value: '30m', label: t.dashboard.feed.timeframes['30m'] },
    { value: '1h', label: t.dashboard.feed.timeframes['1h'] },
    { value: '4h', label: t.dashboard.feed.timeframes['4h'] },
    { value: '1d', label: t.dashboard.feed.timeframes['1d'] },
    { value: '1w', label: t.dashboard.feed.timeframes['1w'] },
  ];

  const sortOptions = [
    { value: 'createdAt-desc', label: t.dashboard.feed.sortOptions.newest },
    { value: 'createdAt-asc', label: t.dashboard.feed.sortOptions.oldest },
    { value: 'riskReward-desc', label: t.dashboard.feed.sortOptions.highestRR },
    { value: 'riskReward-asc', label: t.dashboard.feed.sortOptions.lowestRR },
    { value: 'confidence-desc', label: t.dashboard.feed.sortOptions.highestConfidence },
  ];

  const handleFilterChange = (key: keyof FilterValues, value: any) => {
    setLocalFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSortChange = (sortValue: string) => {
    const [sortBy, order] = sortValue.split('-');
    setLocalFilters((prev) => ({
      ...prev,
      sortBy: sortBy as any,
      order: order as 'asc' | 'desc',
    }));
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
  };

  const handleClear = () => {
    const cleared: FilterValues = {};
    setLocalFilters(cleared);
    setSymbolSearch('');
    onFiltersChange(cleared);
  };

  const getCurrentSortValue = () => {
    if (localFilters.sortBy && localFilters.order) {
      return `${localFilters.sortBy}-${localFilters.order}`;
    }
    return 'createdAt-desc';
  };

  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 mb-6 transition-colors duration-200">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {/* Market */}
        <div>
          <label className="block text-[var(--text-secondary)] text-sm mb-2 transition-colors duration-200">
            {t.dashboard.feed.filters.market}
          </label>
          <div className="relative">
            <select
              value={localFilters.market || ''}
              onChange={(e) => handleFilterChange('market', e.target.value || undefined)}
              className="w-full px-4 py-2.5 bg-[var(--bg-tertiary)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] appearance-none cursor-pointer hover:border-[var(--primary-default)] transition-all duration-200 focus:outline-none focus:border-[var(--primary-default)]"
            >
              {markets.map((market) => (
                <option key={market.value || 'all'} value={market.value || ''}>
                  {market.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
          </div>
        </div>

        {/* Symbol Search */}
        <div>
          <label className="block text-[var(--text-secondary)] text-sm mb-2 transition-colors duration-200">
            {t.dashboard.feed.filters.symbol}
          </label>
          <div className="relative">
            <input
              type="text"
              value={symbolSearch}
              onChange={(e) => {
                setSymbolSearch(e.target.value);
                handleFilterChange('symbol', e.target.value || undefined);
              }}
              placeholder={t.dashboard.feed.filters.searchSymbol}
              className="w-full px-4 py-2.5 pl-10 bg-[var(--bg-tertiary)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] hover:border-[var(--primary-default)] transition-all duration-200 focus:outline-none focus:border-[var(--primary-default)]"
            />
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
            />
            {symbolSearch && (
              <button
                onClick={() => {
                  setSymbolSearch('');
                  handleFilterChange('symbol', undefined);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Signal Type */}
        <div>
          <label className="block text-[var(--text-secondary)] text-sm mb-2 transition-colors duration-200">
            {t.dashboard.feed.filters.signalType}
          </label>
          <div className="relative">
            <select
              value={localFilters.signalType || ''}
              onChange={(e) => handleFilterChange('signalType', e.target.value || undefined)}
              className="w-full px-4 py-2.5 bg-[var(--bg-tertiary)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] appearance-none cursor-pointer hover:border-[var(--primary-default)] transition-all duration-200 focus:outline-none focus:border-[var(--primary-default)]"
            >
              {signalTypes.map((type) => (
                <option key={type.value || 'all'} value={type.value || ''}>
                  {type.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
          </div>
        </div>

        {/* Timeframe */}
        <div>
          <label className="block text-[var(--text-secondary)] text-sm mb-2 transition-colors duration-200">
            {t.dashboard.feed.filters.timeframe}
          </label>
          <div className="relative">
            <select
              value={localFilters.timeframe || ''}
              onChange={(e) => handleFilterChange('timeframe', e.target.value || undefined)}
              className="w-full px-4 py-2.5 bg-[var(--bg-tertiary)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] appearance-none cursor-pointer hover:border-[var(--primary-default)] transition-all duration-200 focus:outline-none focus:border-[var(--primary-default)]"
            >
              {timeframes.map((tf) => (
                <option key={tf.value || 'all'} value={tf.value || ''}>
                  {tf.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
          </div>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-[var(--text-secondary)] text-sm mb-2 transition-colors duration-200">
            {t.dashboard.feed.filters.sort}
          </label>
          <div className="relative">
            <select
              value={getCurrentSortValue()}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full px-4 py-2.5 bg-[var(--bg-tertiary)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] appearance-none cursor-pointer hover:border-[var(--primary-default)] transition-all duration-200 focus:outline-none focus:border-[var(--primary-default)]"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-[var(--border-divider)]">
        <button
          onClick={handleClear}
          className="px-6 py-2.5 border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all duration-200"
        >
          {t.dashboard.feed.filters.clear}
        </button>
        <button
          onClick={handleApply}
          className="px-6 py-2.5 bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white rounded-lg transition-all duration-200"
        >
          {t.dashboard.feed.filters.apply}
        </button>
      </div>
    </div>
  );
}
