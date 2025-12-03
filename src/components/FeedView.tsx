import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useSignals } from '../hooks/useSignals';
import { LayoutGrid, List, Loader } from 'lucide-react';
import { SignalFilters, FilterValues } from './SignalFilters';
import { SignalCard } from './SignalCard';
import { SignalListItem } from './SignalListItem';

type FeedTab = 'all' | 'following' | 'bookmarked';
type ViewMode = 'card' | 'list';

interface FeedViewProps {
  onViewSignal?: (signalId: string) => void;
}

export function FeedView({ onViewSignal }: FeedViewProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<FeedTab>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [filters, setFilters] = useState<FilterValues>({});

  const { data, isLoading, error } = useSignals({
    ...filters,
    tab: activeTab,
  });

  const handleBookmark = (signalId: string) => {
    console.log('Bookmark signal:', signalId);
    // TODO: Implement bookmark functionality
  };

  const handleFollow = (traderId: string) => {
    console.log('Follow trader:', traderId);
    // TODO: Implement follow functionality
  };

  const tabs: { id: FeedTab; label: string }[] = [
    { id: 'all', label: t.dashboard.feed.tabs.all },
    { id: 'following', label: t.dashboard.feed.tabs.following },
    { id: 'bookmarked', label: t.dashboard.feed.tabs.bookmarked },
  ];

  return (
    <div className="space-y-6">
      {/* Header: Tabs + View Toggle */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* Tabs */}
        <div className="flex items-center gap-2 p-1 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-default)] transition-colors duration-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-2.5 rounded-md transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-[var(--primary-default)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2 p-1 bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-default)] transition-colors duration-200">
          <button
            onClick={() => setViewMode('card')}
            className={`p-2.5 rounded-md transition-all duration-200 ${
              viewMode === 'card'
                ? 'bg-[var(--primary-default)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
            }`}
            title={t.dashboard.feed.viewMode.card}
          >
            <LayoutGrid size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2.5 rounded-md transition-all duration-200 ${
              viewMode === 'list'
                ? 'bg-[var(--primary-default)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]'
            }`}
            title={t.dashboard.feed.viewMode.list}
          >
            <List size={20} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <SignalFilters filters={filters} onFiltersChange={setFilters} />

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-4">
            <Loader size={40} className="text-[var(--primary-default)] animate-spin" />
            <p className="text-[var(--text-secondary)] transition-colors duration-200">
              Loading signals...
            </p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <p className="text-[var(--status-error)] mb-2">Error loading signals</p>
            <p className="text-[var(--text-tertiary)] text-sm">
              {error instanceof Error ? error.message : 'Unknown error'}
            </p>
          </div>
        </div>
      )}

      {/* Card View */}
      {!isLoading && !error && viewMode === 'card' && (
        <>
          {data && data.signals.length > 0 ? (
            <div className="grid grid-cols-1 gap-3">
              {data.signals.map((signal) => (
                <SignalCard
                  key={signal.id}
                  signal={signal}
                  onBookmark={handleBookmark}
                  onFollow={handleFollow}
                  onClick={onViewSignal}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-default)]">
              <div className="text-center">
                <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                  {t.dashboard.feed.empty.title}
                </h3>
                <p className="text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.feed.empty.description}
                </p>
              </div>
            </div>
          )}
        </>
      )}

      {/* List View */}
      {!isLoading && !error && viewMode === 'list' && (
        <>
          {data && data.signals.length > 0 ? (
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl overflow-hidden transition-colors duration-200">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[var(--border-divider)] bg-[var(--bg-tertiary)]">
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.trader}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.pair}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.type}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.entry}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.targets}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.stopLoss}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.status}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.rr}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.age}
                      </th>
                      <th className="px-4 py-3 text-left text-[var(--text-secondary)] text-sm transition-colors duration-200">
                        {t.dashboard.feed.table.actions}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.signals.map((signal) => (
                      <SignalListItem
                        key={signal.id}
                        signal={signal}
                        onBookmark={handleBookmark}
                        onFollow={handleFollow}
                        onClick={onViewSignal}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border-default)]">
              <div className="text-center">
                <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                  {t.dashboard.feed.empty.title}
                </h3>
                <p className="text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.feed.empty.description}
                </p>
              </div>
            </div>
          )}
        </>
      )}

      {/* Pagination Info */}
      {data && data.signals.length > 0 && (
        <div className="flex items-center justify-between pt-4">
          <p className="text-[var(--text-secondary)] text-sm transition-colors duration-200">
            Showing {data.signals.length} of {data.total} signals
          </p>
          {data.totalPages > 1 && (
            <p className="text-[var(--text-tertiary)] text-sm transition-colors duration-200">
              Page {data.page} of {data.totalPages}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
