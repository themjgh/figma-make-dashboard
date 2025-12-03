import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import type { Trader } from '../types/api';
import { TrendingUp, Users, Target, Shield, CheckCircle, UserPlus, UserCheck } from 'lucide-react';

interface TraderCardProps {
  trader: Trader;
  onCopy?: (traderId: string) => void;
  onViewProfile?: (traderId: string) => void;
  featured?: boolean;
  viewMode?: 'grid' | 'list';
}

function MiniChart({ data }: { data: { timestamp: number; value: number }[] }) {
  if (!data || data.length === 0) return null;

  const minValue = Math.min(...data.map(d => d.value));
  const maxValue = Math.max(...data.map(d => d.value));
  const range = maxValue - minValue || 1;
  
  const points = data.map((point, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 100 - ((point.value - minValue) / range) * 100;
    return `${x},${y}`;
  }).join(' ');

  const isPositive = data[data.length - 1].value > data[0].value;
  const color = isPositive ? '#10b981' : '#ef4444';

  return (
    <div className="h-16 w-full relative">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100 100">
        <defs>
          <linearGradient id={`gradient-${data[0]?.timestamp}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>
        <polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
        />
        <polygon
          points={`0,100 ${points} 100,100`}
          fill={`url(#gradient-${data[0]?.timestamp})`}
        />
      </svg>
    </div>
  );
}

export function TraderCard({ trader, onCopy, onViewProfile, featured = false, viewMode = 'grid' }: TraderCardProps) {
  const { t } = useTranslation();
  const [isFollowing, setIsFollowing] = useState(false);

  const handleCopy = () => {
    if (onCopy) {
      onCopy(trader.id);
    }
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const isPositiveReturn = trader.return12M > 0;

  if (viewMode === 'list') {
    return (
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-all duration-200 hover:border-[var(--primary-default)] cursor-pointer">
        <div className="flex items-center gap-6">
          {/* Avatar & Info */}
          <div className="flex items-center gap-4 flex-1">
            <div className="relative">
              <img
                src={trader.avatar}
                alt={trader.name}
                className="w-16 h-16 rounded-full"
              />
              {featured && (
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#f59e0b] flex items-center justify-center">
                  <CheckCircle size={14} className="text-white" />
                </div>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                  {trader.name}
                </h3>
                <span className="px-2 py-0.5 rounded bg-[var(--status-success)]/10 text-[var(--status-success)] text-[12px] font-semibold">
                  {t.dashboard.tradersHub.trader.verified}
                </span>
              </div>
              <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                @{trader.username}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-8">
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px] mb-1">
                {t.dashboard.tradersHub.trader.return12M}
              </p>
              <p className={`font-semibold ${isPositiveReturn ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                {isPositiveReturn ? '+' : ''}{trader.return12M.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px] mb-1">
                {t.dashboard.tradersHub.trader.followers}
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                {trader.followers.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px] mb-1">
                {t.dashboard.tradersHub.trader.winRate}
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                {trader.winRate}%
              </p>
            </div>
            <div>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px] mb-1">
                {t.dashboard.tradersHub.trader.riskScore}
              </p>
              <p className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                {trader.riskScore}/10
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleFollow}
              className={`px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                isFollowing
                  ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] border border-[var(--border-default)]'
                  : 'bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)]'
              }`}
            >
              {isFollowing ? <UserCheck size={16} /> : <UserPlus size={16} />}
              <span className="hidden xl:inline">
                {isFollowing ? t.dashboard.tradersHub.trader.following : t.dashboard.tradersHub.trader.follow}
              </span>
            </button>
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--primary-default)] transition-all duration-200"
            >
              {t.dashboard.tradersHub.trader.copy}
            </button>
            {onViewProfile && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onViewProfile(trader.id);
                }}
                className="px-4 py-2 rounded-lg bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)] transition-all duration-200"
              >
                {t.dashboard.tradersHub.trader.viewProfile}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-all duration-200 hover:border-[var(--primary-default)] cursor-pointer ${
      featured ? 'ring-2 ring-[#f59e0b]/20' : ''
    }`}>
      {/* Header */}
      <div className="flex items-start gap-4 mb-6">
        <div className="relative">
          <img
            src={trader.avatar}
            alt={trader.name}
            className="w-16 h-16 rounded-full"
          />
          {featured && (
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#f59e0b] flex items-center justify-center">
              <CheckCircle size={14} className="text-white" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold truncate">
              {trader.name}
            </h3>
          </div>
          <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] truncate">
            @{trader.username}
          </p>
          <span className="inline-block mt-2 px-2 py-0.5 rounded bg-[var(--status-success)]/10 text-[var(--status-success)] text-[12px] font-semibold">
            {t.dashboard.tradersHub.trader.verified}
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="mb-6">
        <MiniChart data={trader.chartData} />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={14} className="text-[var(--text-tertiary)]" />
            <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px]">
              {t.dashboard.tradersHub.trader.return12M}
            </p>
          </div>
          <p className={`font-semibold ${isPositiveReturn ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
            {isPositiveReturn ? '+' : ''}{trader.return12M.toFixed(1)}%
          </p>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users size={14} className="text-[var(--text-tertiary)]" />
            <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px]">
              {t.dashboard.tradersHub.trader.followers}
            </p>
          </div>
          <p className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
            {trader.followers.toLocaleString()}
          </p>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Target size={14} className="text-[var(--text-tertiary)]" />
            <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px]">
              {t.dashboard.tradersHub.trader.winRate}
            </p>
          </div>
          <p className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
            {trader.winRate}%
          </p>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Shield size={14} className="text-[var(--text-tertiary)]" />
            <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px]">
              {t.dashboard.tradersHub.trader.riskScore}
            </p>
          </div>
          <p className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
            {trader.riskScore}/10
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <div className="flex gap-2">
          <button
            onClick={handleFollow}
            className={`flex-1 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              isFollowing
                ? 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] border border-[var(--border-default)]'
                : 'bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)]'
            }`}
          >
            {isFollowing ? <UserCheck size={16} /> : <UserPlus size={16} />}
            <span>{isFollowing ? t.dashboard.tradersHub.trader.following : t.dashboard.tradersHub.trader.follow}</span>
          </button>
          <button
            onClick={handleCopy}
            className="px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--primary-default)] transition-all duration-200"
          >
            {t.dashboard.tradersHub.trader.copy}
          </button>
        </div>
        {onViewProfile && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewProfile(trader.id);
            }}
            className="w-full py-2 rounded-lg border border-[var(--primary-default)] text-[var(--primary-default)] hover:bg-[var(--primary-default)] hover:text-white transition-all duration-200"
          >
            {t.dashboard.tradersHub.trader.viewProfile}
          </button>
        )}
      </div>
    </div>
  );
}
