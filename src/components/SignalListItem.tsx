import { useTranslation } from '../hooks/useTranslation';
import { Star, Bookmark, TrendingUp, TrendingDown } from 'lucide-react';
import type { Signal } from '../types/api';

interface SignalListItemProps {
  signal: Signal;
  onBookmark?: (signalId: string) => void;
  onFollow?: (traderId: string) => void;
  onClick?: (signalId: string) => void;
}

export function SignalListItem({ signal, onBookmark, onFollow, onClick }: SignalListItemProps) {
  const { t } = useTranslation();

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
      return 'text-[var(--status-success)]';
    }
    return 'text-[var(--status-error)]';
  };

  const getSignalTypeIcon = (type: Signal['signalType']) => {
    if (type.includes('BUY') || type.includes('LONG')) {
      return <TrendingUp size={14} />;
    }
    return <TrendingDown size={14} />;
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date().getTime();
    const created = new Date(dateString).getTime();
    const diffMinutes = Math.floor((now - created) / (1000 * 60));

    if (diffMinutes < 1) return t.dashboard.feed.card.timeAgo.justNow;
    if (diffMinutes < 60) return `${diffMinutes}m`;
    
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d`;
  };

  return (
    <tr 
      onClick={() => onClick?.(signal.id)}
      className="border-b border-[var(--border-divider)] hover:bg-[var(--bg-tertiary)] transition-colors duration-200 cursor-pointer"
    >
      {/* Trader */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-2">
          <img
            src={signal.traderAvatar}
            alt={signal.traderName}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="text-[var(--text-primary)] transition-colors duration-200 text-sm truncate">
              {signal.traderName}
            </p>
            <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-xs truncate">
              {signal.traderUsername}
            </p>
          </div>
        </div>
      </td>

      {/* Pair */}
      <td className="px-4 py-4">
        <p className="text-[var(--text-primary)] transition-colors duration-200">
          {signal.symbol}
        </p>
      </td>

      {/* Type */}
      <td className="px-4 py-4">
        <div className={`flex items-center gap-1 ${getSignalTypeColor(signal.signalType)}`}>
          {getSignalTypeIcon(signal.signalType)}
          <span className="text-sm">{signal.signalType.replace('_', ' ')}</span>
        </div>
      </td>

      {/* Entry */}
      <td className="px-4 py-4">
        <p className="text-[var(--text-primary)] transition-colors duration-200">
          {signal.entryPrice.toLocaleString()}
        </p>
      </td>

      {/* Targets */}
      <td className="px-4 py-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 text-xs text-[var(--status-success)]">
            {[signal.tp1, signal.tp2, signal.tp3, signal.tp4]
              .filter(Boolean)
              .map((tp, idx) => (
                <span key={idx}>{tp?.toLocaleString()}</span>
              ))
              .reduce((prev: any, curr: any, idx: number) => (
                idx === 0 ? [curr] : [...prev, <span key={`sep-${idx}`} className="text-[var(--text-tertiary)]">/</span>, curr]
              ), [])}
          </div>
        </div>
      </td>

      {/* Stop Loss */}
      <td className="px-4 py-4">
        <p className="text-[var(--status-error)] transition-colors duration-200">
          {signal.stopLoss.toLocaleString()}
        </p>
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <span className={`px-2 py-1 rounded text-xs whitespace-nowrap ${getStatusColor(signal.status)}`}>
          {t.dashboard.feed.status[signal.status]}
        </span>
      </td>

      {/* R/R */}
      <td className="px-4 py-4">
        <p className="text-[var(--text-primary)] transition-colors duration-200">
          {signal.riskReward.toFixed(1)}
        </p>
      </td>

      {/* Age */}
      <td className="px-4 py-4">
        <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm">
          {formatTimeAgo(signal.createdAt)}
        </p>
      </td>

      {/* Actions */}
      <td className="px-4 py-4">
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onFollow?.(signal.traderId);
            }}
            className="p-1.5 rounded hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-all duration-200"
            title={t.dashboard.feed.card.follow}
          >
            <Star size={16} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onBookmark?.(signal.id);
            }}
            className="p-1.5 rounded hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-all duration-200"
            title={t.dashboard.feed.card.bookmark}
          >
            <Bookmark size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
