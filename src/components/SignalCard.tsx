import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { Star, Bookmark, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { ChartModal } from './ChartModal';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Signal } from '../types/api';

interface SignalCardProps {
  signal: Signal;
  onBookmark?: (signalId: string) => void;
  onFollow?: (traderId: string) => void;
  onClick?: (signalId: string) => void;
}

export function SignalCard({ signal, onBookmark, onFollow, onClick }: SignalCardProps) {
  const { t } = useTranslation();
  const [isChartModalOpen, setIsChartModalOpen] = useState(false);

  const getStatusColor = (status: Signal['status']) => {
    switch (status) {
      case 'ready_to_enter':
        return 'text-[var(--status-success)] bg-[var(--status-success)]/10';
      case 'missed_entry':
        return 'text-[var(--text-tertiary)] bg-[var(--bg-tertiary)]';
      case 'hit_tp':
        return 'text-[#4a90e2] bg-[#4a90e2]/10';
      case 'hit_sl':
        return 'text-[var(--status-error)] bg-[var(--status-error)]/10';
      case 'active_trade':
        return 'text-[var(--status-warning)] bg-[var(--status-warning)]/10';
      default:
        return 'text-[var(--text-secondary)] bg-[var(--bg-tertiary)]';
    }
  };

  const getSignalTypeColor = (type: Signal['signalType']) => {
    if (type.includes('BUY') || type.includes('LONG')) {
      return 'text-[var(--status-success)] bg-[var(--status-success)]/10';
    }
    return 'text-[var(--status-error)] bg-[var(--status-error)]/10';
  };

  const getSignalTypeIcon = (type: Signal['signalType']) => {
    if (type.includes('BUY') || type.includes('LONG')) {
      return <TrendingUp size={16} />;
    }
    return <TrendingDown size={16} />;
  };

  const getAccuracyBadgeColor = (accuracy: Signal['traderAccuracy']) => {
    switch (accuracy) {
      case 'high':
        return 'bg-[var(--status-success)]/10 text-[var(--status-success)]';
      case 'medium':
        return 'bg-[var(--status-warning)]/10 text-[var(--status-warning)]';
      case 'low':
        return 'bg-[var(--status-error)]/10 text-[var(--status-error)]';
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date().getTime();
    const created = new Date(dateString).getTime();
    const diffMinutes = Math.floor((now - created) / (1000 * 60));

    if (diffMinutes < 1) return t.dashboard.feed.card.timeAgo.justNow;
    if (diffMinutes < 60) return t.dashboard.feed.card.timeAgo.minutesAgo.replace('{{count}}', diffMinutes.toString());
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return t.dashboard.feed.card.timeAgo.hoursAgo.replace('{{count}}', diffHours.toString());
    
    const diffDays = Math.floor(diffHours / 24);
    return t.dashboard.feed.card.timeAgo.daysAgo.replace('{{count}}', diffDays.toString());
  };

  return (
    <div 
      onClick={() => onClick?.(signal.id)}
      className="bg-[rgb(255,255,255)] border border-[var(--border-default)] rounded-xl p-3 hover:border-[var(--primary-default)] transition-all duration-200 group cursor-pointer"
    >
      {/* Header: Trader Info */}
      <div className="flex items-center gap-2 mb-3">
        <img
          src={signal.traderAvatar}
          alt={signal.traderName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="text-[var(--text-primary)] transition-colors duration-200 truncate">
              {signal.traderName}
            </h4>
            <span className={`px-2 py-0.5 rounded-full text-xs ${getAccuracyBadgeColor(signal.traderAccuracy)}`}>
              {t.dashboard.feed.accuracy[signal.traderAccuracy]}
            </span>
          </div>
          <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm">
            {signal.traderUsername}
          </p>
        </div>
      </div>

      {/* Main Content: Chart + Details */}
      <div className="flex gap-3 mb-3">
        {/* Chart Preview - Square */}
        <div 
          className="relative rounded-lg overflow-hidden cursor-pointer group/chart flex-shrink-0"
          onClick={(e) => {
            e.stopPropagation();
            setIsChartModalOpen(true);
          }}
          style={{ width: '140px', height: '140px' }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=400&fit=crop"
            alt="Chart preview"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[var(--bg-overlay)] opacity-0 group-hover/chart:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <div className="bg-[var(--bg-elevated)] rounded-full p-2">
              <BarChart3 size={20} className="text-[var(--primary-default)]" />
            </div>
          </div>
        </div>

        {/* Content Side */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Trade Type & Symbol */}
          <div className="flex items-center justify-between mb-2">
            <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-xs ${getSignalTypeColor(signal.signalType)}`}>
              {getSignalTypeIcon(signal.signalType)}
              <span>{signal.signalType.replace('_', ' ')}</span>
            </div>
            <h3 className="text-[var(--text-primary)] transition-colors duration-200">
              {signal.symbol}
            </h3>
          </div>

          {/* Price Levels - Compact */}
          <div className="p-2 bg-[var(--bg-tertiary)] rounded-lg flex-1 space-y-1.5">
            {/* Entry, TP1, SL */}
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              {/* Entry */}
              <div>
                <p className="text-[var(--text-tertiary)] transition-colors duration-200 mb-0.5">
                  {t.dashboard.feed.card.entry}
                </p>
                <p className="text-[var(--text-primary)] transition-colors duration-200">
                  {signal.entryPrice.toLocaleString()}
                </p>
              </div>

              {/* First Take Profit */}
              {signal.tp1 && (
                <div>
                  <p className="text-[var(--text-tertiary)] transition-colors duration-200 mb-0.5">
                    TP1
                  </p>
                  <p className="text-[var(--status-success)] transition-colors duration-200">
                    {signal.tp1.toLocaleString()}
                  </p>
                </div>
              )}

              {/* Stop Loss */}
              <div>
                <p className="text-[var(--text-tertiary)] transition-colors duration-200 mb-0.5">
                  {t.dashboard.feed.card.sl}
                </p>
                <p className="text-[var(--status-error)] transition-colors duration-200">
                  {signal.stopLoss.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Additional Take Profits */}
            {(signal.tp2 || signal.tp3 || signal.tp4) && (
              <div className="pt-1 border-t border-[var(--border-divider)]">
                <div className="grid grid-cols-3 gap-1 text-xs">
                  {[signal.tp2, signal.tp3, signal.tp4].map((tp, idx) => (
                    tp && (
                      <div key={idx} className="text-center p-1 bg-[var(--bg-secondary)] rounded">
                        <p className="text-[var(--text-tertiary)]">TP{idx + 2}</p>
                        <p className="text-[var(--status-success)]">{tp.toLocaleString()}</p>
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-2">
        {signal.tags.map((tag, idx) => (
          <span
            key={idx}
            className="px-2 py-0.5 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] rounded text-xs transition-colors duration-200"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer: Stats & Actions */}
      <div className="flex items-center justify-between pt-2.5 border-t border-[var(--border-divider)]">
        <div className="flex items-center gap-3">
          {/* Status */}
          <div className={`px-2 py-1 rounded text-xs ${getStatusColor(signal.status)}`}>
            {t.dashboard.feed.status[signal.status]}
          </div>

          {/* R/R */}
          <div className="flex items-center gap-1 text-[var(--text-secondary)] text-sm">
            <span className="text-[var(--text-tertiary)]">{t.dashboard.feed.card.rr}:</span>
            <span>{signal.riskReward.toFixed(1)}</span>
          </div>

          {/* Time */}
          <div className="text-[var(--text-tertiary)] text-xs">
            {formatTimeAgo(signal.createdAt)}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFollow?.(signal.traderId);
            }}
            className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-all duration-200"
            title={t.dashboard.feed.card.follow}
          >
            <Star size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookmark?.(signal.id);
            }}
            className="p-1.5 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-all duration-200"
            title={t.dashboard.feed.card.bookmark}
          >
            <Bookmark size={18} />
          </button>
        </div>
      </div>

      {/* Chart Modal */}
      <ChartModal
        isOpen={isChartModalOpen}
        onClose={() => setIsChartModalOpen(false)}
        symbol={signal.symbol}
        entryPrice={signal.entryPrice}
        tp1={signal.tp1}
        stopLoss={signal.stopLoss}
      />
    </div>
  );
}
