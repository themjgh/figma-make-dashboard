import { useTranslation } from '../hooks/useTranslation';
import { useSignalDetail } from '../hooks/useSignalDetail';
import { SignalCard } from './SignalCard';
import { TradingChart } from './TradingChart';
import {
  ArrowLeft,
  Star,
  Bookmark,
  User,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Shield,
  Activity,
  Users,
  Award,
  Calendar,
  CheckCircle,
} from 'lucide-react';

interface SignalDetailViewProps {
  signalId: string;
  onBack: () => void;
  onViewTrader?: (traderId: string) => void;
}

export function SignalDetailView({ signalId, onBack, onViewTrader }: SignalDetailViewProps) {
  const { t } = useTranslation();
  const { data: signal, isLoading, error } = useSignalDetail(signalId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-default)]"></div>
      </div>
    );
  }

  if (error || !signal) {
    return (
      <div className="text-center py-20">
        <Activity size={64} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
        <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
          Signal not found
        </h3>
      </div>
    );
  }

  const getSignalTypeColor = () => {
    if (signal.signalType.includes('BUY') || signal.signalType.includes('LONG')) {
      return 'text-[var(--status-success)] bg-[var(--status-success)]/10';
    }
    return 'text-[var(--status-error)] bg-[var(--status-error)]/10';
  };

  const getSignalTypeIcon = () => {
    if (signal.signalType.includes('BUY') || signal.signalType.includes('LONG')) {
      return <TrendingUp size={20} />;
    }
    return <TrendingDown size={20} />;
  };

  const getStatusColor = () => {
    switch (signal.status) {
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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-all duration-200"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-[var(--text-primary)] transition-colors duration-200">
            {t.dashboard.signalDetail.title}
          </h2>
          <p className="text-[var(--text-secondary)] transition-colors duration-200">
            {signal.symbol} • {signal.market}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Signal Overview */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${getSignalTypeColor()}`}>
                  {getSignalTypeIcon()}
                  <span>{signal.signalType.replace('_', ' ')}</span>
                </div>
                <div className={`px-3 py-1 rounded-lg ${getStatusColor()}`}>
                  {t.dashboard.feed.status[signal.status]}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-all duration-200">
                  <Star size={20} />
                </button>
                <button className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-all duration-200">
                  <Bookmark size={20} />
                </button>
              </div>
            </div>

            {/* Price Levels */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-[var(--bg-tertiary)] p-4 rounded-lg">
                <p className="text-[var(--text-tertiary)] text-sm mb-1">{t.dashboard.feed.card.entry}</p>
                <p className="text-[var(--text-primary)] transition-colors duration-200">
                  {signal.entryPrice.toLocaleString()}
                </p>
              </div>
              {signal.tp1 && (
                <div className="bg-[var(--bg-tertiary)] p-4 rounded-lg">
                  <p className="text-[var(--text-tertiary)] text-sm mb-1">TP1</p>
                  <p className="text-[var(--status-success)]">{signal.tp1.toLocaleString()}</p>
                </div>
              )}
              <div className="bg-[var(--bg-tertiary)] p-4 rounded-lg">
                <p className="text-[var(--text-tertiary)] text-sm mb-1">{t.dashboard.feed.card.sl}</p>
                <p className="text-[var(--status-error)]">{signal.stopLoss.toLocaleString()}</p>
              </div>
              <div className="bg-[var(--bg-tertiary)] p-4 rounded-lg">
                <p className="text-[var(--text-tertiary)] text-sm mb-1">{t.dashboard.feed.card.rr}</p>
                <p className="text-[var(--text-primary)] transition-colors duration-200">
                  {signal.riskReward.toFixed(1)}
                </p>
              </div>
            </div>

            {/* Additional Take Profits */}
            {(signal.tp2 || signal.tp3 || signal.tp4) && (
              <div className="mb-6">
                <p className="text-[var(--text-tertiary)] text-sm mb-3">
                  {t.dashboard.feed.card.additionalTPs}
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {[signal.tp2, signal.tp3, signal.tp4].map((tp, idx) =>
                    tp ? (
                      <div key={idx} className="text-center p-3 bg-[var(--bg-tertiary)] rounded-lg">
                        <p className="text-[var(--text-tertiary)] text-xs">TP{idx + 2}</p>
                        <p className="text-[var(--status-success)]">{tp.toLocaleString()}</p>
                      </div>
                    ) : null
                  )}
                </div>
              </div>
            )}

            {/* Description */}
            {signal.description && (
              <div className="mb-6">
                <h4 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                  {t.dashboard.signalDetail.description}
                </h4>
                <p className="text-[var(--text-secondary)] transition-colors duration-200">
                  {signal.description}
                </p>
              </div>
            )}

            {/* Analysis */}
            {signal.analysis && (
              <div>
                <h4 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
                  {t.dashboard.signalDetail.analysis}
                </h4>
                <p className="text-[var(--text-secondary)] transition-colors duration-200">
                  {signal.analysis}
                </p>
              </div>
            )}
          </div>

          {/* Chart */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <h4 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
              {t.dashboard.signalDetail.chartModal.title}
            </h4>
            <TradingChart
              symbol={signal.symbol}
              entryPrice={signal.entryPrice}
              tp1={signal.tp1}
              stopLoss={signal.stopLoss}
            />
          </div>

          {/* Signal Info */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <h4 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
              Signal Information
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Activity className="text-[var(--text-tertiary)]" size={20} />
                <div>
                  <p className="text-[var(--text-tertiary)] text-sm">{t.dashboard.signalDetail.signalInfo.market}</p>
                  <p className="text-[var(--text-primary)] transition-colors duration-200">{signal.market}</p>
                </div>
              </div>
              {signal.timeframe && (
                <div className="flex items-center gap-3">
                  <Clock className="text-[var(--text-tertiary)]" size={20} />
                  <div>
                    <p className="text-[var(--text-tertiary)] text-sm">{t.dashboard.signalDetail.signalInfo.timeframe}</p>
                    <p className="text-[var(--text-primary)] transition-colors duration-200">{signal.timeframe}</p>
                  </div>
                </div>
              )}
              {signal.confidence && (
                <div className="flex items-center gap-3">
                  <Target className="text-[var(--text-tertiary)]" size={20} />
                  <div>
                    <p className="text-[var(--text-tertiary)] text-sm">{t.dashboard.signalDetail.signalInfo.confidence}</p>
                    <p className="text-[var(--text-primary)] transition-colors duration-200">{signal.confidence}%</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Shield className="text-[var(--text-tertiary)]" size={20} />
                <div>
                  <p className="text-[var(--text-tertiary)] text-sm">{t.dashboard.signalDetail.signalInfo.riskReward}</p>
                  <p className="text-[var(--text-primary)] transition-colors duration-200">{signal.riskReward.toFixed(1)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="text-[var(--text-tertiary)]" size={20} />
                <div>
                  <p className="text-[var(--text-tertiary)] text-sm">{t.dashboard.signalDetail.signalInfo.created}</p>
                  <p className="text-[var(--text-primary)] transition-colors duration-200 text-sm">
                    {formatDate(signal.createdAt)}
                  </p>
                </div>
              </div>
              {signal.executedAt && (
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-[var(--text-tertiary)]" size={20} />
                  <div>
                    <p className="text-[var(--text-tertiary)] text-sm">{t.dashboard.signalDetail.signalInfo.executed}</p>
                    <p className="text-[var(--text-primary)] transition-colors duration-200 text-sm">
                      {formatDate(signal.executedAt)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Related Signals */}
          {signal.relatedSignals && signal.relatedSignals.length > 0 && (
            <div>
              <h4 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
                {t.dashboard.signalDetail.relatedSignals}
              </h4>
              <div className="space-y-3">
                {signal.relatedSignals.map((relatedSignal) => (
                  <SignalCard key={relatedSignal.id} signal={relatedSignal} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Trader Info */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
            <h4 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
              {t.dashboard.signalDetail.traderInfo}
            </h4>
            <div className="flex items-center gap-3 mb-6">
              <img
                src={signal.traderAvatar}
                alt={signal.traderName}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h5 className="text-[var(--text-primary)] transition-colors duration-200">
                  {signal.traderName}
                </h5>
                <p className="text-[var(--text-tertiary)] text-sm">{signal.traderUsername}</p>
              </div>
            </div>

            {/* Trader Stats */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Users size={16} />
                  <span className="text-sm">{t.dashboard.signalDetail.traderStats.followers}</span>
                </div>
                <span className="text-[var(--text-primary)] transition-colors duration-200">
                  {signal.traderFollowers.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Award size={16} />
                  <span className="text-sm">{t.dashboard.signalDetail.traderStats.winRate}</span>
                </div>
                <span className="text-[var(--status-success)]">
                  {signal.traderWinRate.toFixed(1)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Activity size={16} />
                  <span className="text-sm">{t.dashboard.signalDetail.traderStats.totalTrades}</span>
                </div>
                <span className="text-[var(--text-primary)] transition-colors duration-200">
                  {signal.traderTotalTrades}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <TrendingUp size={16} />
                  <span className="text-sm">{t.dashboard.signalDetail.traderStats.return12M}</span>
                </div>
                <span className="text-[var(--status-success)]">
                  +{signal.traderReturn12M.toFixed(1)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Shield size={16} />
                  <span className="text-sm">{t.dashboard.signalDetail.traderStats.riskScore}</span>
                </div>
                <span className="text-[var(--text-primary)] transition-colors duration-200">
                  {signal.traderRiskScore.toFixed(1)}/10
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={() => onViewTrader?.(signal.traderId)}
                className="w-full px-4 py-2 bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                <User size={16} />
                {t.dashboard.signalDetail.actions.viewTrader}
              </button>
              <button className="w-full px-4 py-2 bg-[var(--bg-tertiary)] hover:bg-[var(--bg-elevated)] text-[var(--text-primary)] rounded-lg transition-all duration-200 flex items-center justify-center gap-2">
                <Star size={16} />
                {t.dashboard.signalDetail.actions.follow}
              </button>
            </div>
          </div>

          {/* Tags */}
          {signal.tags && signal.tags.length > 0 && (
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
              <h4 className="text-[var(--text-primary)] transition-colors duration-200 mb-3">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {signal.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-[var(--bg-tertiary)] text-[var(--text-secondary)] rounded-lg text-sm transition-colors duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
