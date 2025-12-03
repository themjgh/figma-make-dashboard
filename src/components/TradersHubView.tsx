import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useTraders } from '../hooks/useTraders';
import { TraderCard } from './TraderCard';
import { Search, Filter, Grid3x3, List, TrendingUp, Users, Award, Activity, X, ChevronDown } from 'lucide-react';

interface TradersHubViewProps {
  onViewTrader?: (traderId: string) => void;
}

export function TradersHubView({ onViewTrader }: TradersHubViewProps = {}) {
  const { t } = useTranslation();
  const { data, isLoading } = useTraders();
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('return');
  
  // Filter states
  const [performanceFilter, setPerformanceFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');
  const [assetFilter, setAssetFilter] = useState('all');
  const [followersFilter, setFollowersFilter] = useState('all');

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-default)]"></div>
      </div>
    );
  }

  const traders = data?.traders || [];
  
  // Filter traders
  const filteredTraders = traders.filter(trader => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (!trader.name.toLowerCase().includes(query) && 
          !trader.username.toLowerCase().includes(query)) {
        return false;
      }
    }

    // Performance filter
    if (performanceFilter !== 'all') {
      if (performanceFilter === 'top' && trader.return12M <= 20) return false;
      if (performanceFilter === 'good' && (trader.return12M < 10 || trader.return12M > 20)) return false;
      if (performanceFilter === 'moderate' && (trader.return12M < 0 || trader.return12M >= 10)) return false;
    }

    // Risk filter
    if (riskFilter !== 'all') {
      if (riskFilter === 'low' && trader.riskScore > 3) return false;
      if (riskFilter === 'medium' && (trader.riskScore < 4 || trader.riskScore > 6)) return false;
      if (riskFilter === 'high' && trader.riskScore < 7) return false;
    }

    // Followers filter
    if (followersFilter !== 'all') {
      if (followersFilter === 'popular' && trader.followers <= 1000) return false;
      if (followersFilter === 'rising' && (trader.followers < 100 || trader.followers > 1000)) return false;
      if (followersFilter === 'new' && trader.followers >= 100) return false;
    }

    return true;
  });

  // Sort traders
  const sortedTraders = [...filteredTraders].sort((a, b) => {
    switch (sortBy) {
      case 'return':
        return b.return12M - a.return12M;
      case 'followers':
        return b.followers - a.followers;
      case 'winRate':
        return b.winRate - a.winRate;
      default:
        return 0;
    }
  });

  // Featured traders (top 3)
  const featuredTraders = traders.slice(0, 3);

  // Stats
  const stats = [
    {
      label: t.dashboard.tradersHub.stats.totalTraders,
      value: traders.length.toString(),
      icon: Users,
      color: '#2262FF',
    },
    {
      label: t.dashboard.tradersHub.stats.following,
      value: '12',
      icon: Award,
      color: '#10b981',
    },
    {
      label: t.dashboard.tradersHub.stats.avgReturn,
      value: '+18.5%',
      icon: TrendingUp,
      color: '#f59e0b',
    },
    {
      label: t.dashboard.tradersHub.stats.activeNow,
      value: '24',
      icon: Activity,
      color: '#ef4444',
    },
  ];

  const hasActiveFilters = performanceFilter !== 'all' || riskFilter !== 'all' || 
                          assetFilter !== 'all' || followersFilter !== 'all';

  const clearFilters = () => {
    setPerformanceFilter('all');
    setRiskFilter('all');
    setAssetFilter('all');
    setFollowersFilter('all');
  };

  return (
    <div>
      {/* Search, Sort & Filters */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.dashboard.tradersHub.search.placeholder}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all duration-200 focus:border-[var(--primary-default)] focus:outline-none"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-all duration-200 focus:border-[var(--primary-default)] focus:outline-none cursor-pointer"
            >
              <option value="return">{t.dashboard.tradersHub.sort.return}</option>
              <option value="followers">{t.dashboard.tradersHub.sort.followers}</option>
              <option value="winRate">{t.dashboard.tradersHub.sort.winRate}</option>
            </select>
            <ChevronDown size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none" />
          </div>

          {/* Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-6 py-3 rounded-lg border transition-all duration-200 flex items-center gap-2 ${
              hasActiveFilters
                ? 'bg-[var(--primary-default)] text-white border-[var(--primary-default)]'
                : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-default)] hover:border-[var(--primary-default)]'
            }`}
          >
            <Filter size={20} />
            <span className="hidden sm:inline">{t.dashboard.tradersHub.filters.title}</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-white"></span>
            )}
          </button>

          {/* View Toggle */}
          <div className="flex gap-2 bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded transition-all duration-200 ${
                viewMode === 'grid'
                  ? 'bg-[var(--primary-default)] text-white'
                  : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
              }`}
              title={t.dashboard.tradersHub.view.grid}
            >
              <Grid3x3 size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-[var(--primary-default)] text-white'
                  : 'text-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
              }`}
              title={t.dashboard.tradersHub.view.list}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                {t.dashboard.tradersHub.filters.title}
              </h3>
              <div className="flex items-center gap-3">
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-colors duration-200 text-[14px]"
                  >
                    {t.dashboard.tradersHub.filters.clear}
                  </button>
                )}
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors duration-200"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Performance Filter */}
              <div>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-3">
                  {t.dashboard.tradersHub.filters.performance.title}
                </p>
                <div className="space-y-2">
                  {['all', 'top', 'good', 'moderate'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="performance"
                        checked={performanceFilter === option}
                        onChange={() => setPerformanceFilter(option)}
                        className="w-4 h-4 text-[var(--primary-default)]"
                      />
                      <span className="text-[var(--text-primary)] transition-colors duration-200 text-[14px]">
                        {t.dashboard.tradersHub.filters.performance[option as keyof typeof t.dashboard.tradersHub.filters.performance]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Risk Filter */}
              <div>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-3">
                  {t.dashboard.tradersHub.filters.risk.title}
                </p>
                <div className="space-y-2">
                  {['all', 'low', 'medium', 'high'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="risk"
                        checked={riskFilter === option}
                        onChange={() => setRiskFilter(option)}
                        className="w-4 h-4 text-[var(--primary-default)]"
                      />
                      <span className="text-[var(--text-primary)] transition-colors duration-200 text-[14px]">
                        {t.dashboard.tradersHub.filters.risk[option as keyof typeof t.dashboard.tradersHub.filters.risk]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Asset Filter */}
              <div>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-3">
                  {t.dashboard.tradersHub.filters.assets.title}
                </p>
                <div className="space-y-2">
                  {['all', 'crypto', 'forex', 'stocks', 'commodities'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="assets"
                        checked={assetFilter === option}
                        onChange={() => setAssetFilter(option)}
                        className="w-4 h-4 text-[var(--primary-default)]"
                      />
                      <span className="text-[var(--text-primary)] transition-colors duration-200 text-[14px]">
                        {t.dashboard.tradersHub.filters.assets[option as keyof typeof t.dashboard.tradersHub.filters.assets]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Followers Filter */}
              <div>
                <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-3">
                  {t.dashboard.tradersHub.filters.followers.title}
                </p>
                <div className="space-y-2">
                  {['all', 'popular', 'rising', 'new'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="followers"
                        checked={followersFilter === option}
                        onChange={() => setFollowersFilter(option)}
                        className="w-4 h-4 text-[var(--primary-default)]"
                      />
                      <span className="text-[var(--text-primary)] transition-colors duration-200 text-[14px]">
                        {t.dashboard.tradersHub.filters.followers[option as keyof typeof t.dashboard.tradersHub.filters.followers]}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Featured Traders */}
      {!searchQuery && !hasActiveFilters && (
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
                {t.dashboard.tradersHub.featured.title}
              </h2>
              <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                {t.dashboard.tradersHub.featured.subtitle}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTraders.map((trader) => (
              <TraderCard 
                key={trader.id} 
                trader={trader} 
                featured 
                onViewProfile={onViewTrader}
              />
            ))}
          </div>
        </div>
      )}

      {/* All Traders */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.tradersHub.allTraders.title}
            </h2>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.tradersHub.allTraders.showing.replace('{count}', sortedTraders.length.toString())}
            </p>
          </div>
        </div>

        {sortedTraders.length === 0 ? (
          <div className="text-center py-16 bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl transition-colors duration-200">
            <Search size={48} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
              {t.dashboard.tradersHub.search.noResults}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200">
              {t.dashboard.tradersHub.search.noResultsDescription}
            </p>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' 
            : 'space-y-4'
          }>
            {sortedTraders.map((trader) => (
              <TraderCard 
                key={trader.id} 
                trader={trader} 
                viewMode={viewMode}
                onViewProfile={onViewTrader}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}