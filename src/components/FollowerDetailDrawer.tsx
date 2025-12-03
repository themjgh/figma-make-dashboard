import { useTranslation } from '../hooks/useTranslation';
import { useFollowerDetails, useRemoveFollower } from '../hooks/useFollowers';
import { X, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface FollowerDetailDrawerProps {
  followerId: string;
  onClose: () => void;
}

export function FollowerDetailDrawer({ followerId, onClose }: FollowerDetailDrawerProps) {
  const { t } = useTranslation();
  const { data: follower, isLoading } = useFollowerDetails(followerId);
  const removeFollower = useRemoveFollower();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleRemove = async () => {
    await removeFollower.mutateAsync(followerId);
    onClose();
  };

  if (isLoading || !follower) {
    return (
      <div className="fixed inset-y-0 right-0 w-full lg:w-[600px] bg-[var(--bg-primary)] border-l border-[var(--border-default)] shadow-2xl z-50 overflow-y-auto transition-colors duration-200">
        <div className="p-8 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--primary-default)]"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full lg:w-[600px] bg-[var(--bg-primary)] border-l border-[var(--border-default)] shadow-2xl z-50 overflow-y-auto transition-colors duration-200">
        {/* Header */}
        <div className="sticky top-0 bg-[var(--bg-primary)] border-b border-[var(--border-divider)] p-6 flex items-center justify-between transition-colors duration-200 z-10">
          <h2 className="text-[var(--text-primary)] transition-colors duration-200">
            {t.dashboard.myFollowers.detail.title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
          >
            <X size={20} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Card */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={follower.avatar}
                alt={follower.name}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <h3 className="text-[var(--text-primary)] transition-colors duration-200">
                  {follower.name}
                </h3>
                <p className="text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.myFollowers.table.startDate}: {new Date(follower.copyStartDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm mb-1">
                  {t.dashboard.myFollowers.table.deposited}
                </p>
                <p className="text-[var(--text-primary)] transition-colors duration-200">
                  €{follower.totalDeposited.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm mb-1">
                  {t.dashboard.myFollowers.table.allocated}
                </p>
                <p className="text-[var(--text-primary)] transition-colors duration-200">
                  €{follower.currentlyAllocated.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm mb-1">
                  {t.dashboard.myFollowers.table.profitLoss}
                </p>
                <p className={follower.profitLoss >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}>
                  {follower.profitLoss >= 0 ? '+' : ''}€{follower.profitLoss.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm mb-1">
                  {t.dashboard.myFollowers.detail.riskScore}
                </p>
                <p className="text-[var(--text-primary)] transition-colors duration-200">
                  {follower.riskScore.toFixed(1)}/10
                </p>
              </div>
            </div>
          </div>

          {/* Monthly Profit Chart */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
              {t.dashboard.myFollowers.detail.monthlyProfit}
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={follower.monthlyProfit}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
                <XAxis dataKey="month" stroke="var(--text-tertiary)" />
                <YAxis stroke="var(--text-tertiary)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-default)',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#366bea"
                  strokeWidth={2}
                  dot={{ fill: '#366bea', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Investment History */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
              {t.dashboard.myFollowers.detail.investmentHistory}
            </h3>
            <div className="space-y-3">
              {follower.investmentHistory.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200"
                >
                  <div className="flex items-center gap-3">
                    {item.type === 'deposit' ? (
                      <TrendingUp size={20} className="text-[var(--status-success)]" />
                    ) : (
                      <TrendingDown size={20} className="text-[var(--status-error)]" />
                    )}
                    <div>
                      <p className="text-[var(--text-primary)] transition-colors duration-200">
                        {item.type === 'deposit' ? t.dashboard.myFollowers.detail.deposit : t.dashboard.myFollowers.detail.withdrawal}
                      </p>
                      <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm">
                        {new Date(item.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className={`${item.type === 'deposit' ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}`}>
                    {item.type === 'deposit' ? '+' : '-'}€{item.amount.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Trade Sync History */}
          <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-2xl p-6 transition-colors duration-200">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-4">
              {t.dashboard.myFollowers.detail.tradeSyncHistory}
            </h3>
            {follower.tradeSyncHistory.length === 0 ? (
              <p className="text-[var(--text-secondary)] transition-colors duration-200 text-center py-4">
                {t.dashboard.myFollowers.table.noFollowers}
              </p>
            ) : (
              <div className="space-y-3">
                {follower.tradeSyncHistory.map((trade, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg bg-[var(--bg-tertiary)] transition-colors duration-200"
                  >
                    <div>
                      <p className="text-[var(--text-primary)] transition-colors duration-200">
                        {trade.tradePair}
                      </p>
                      <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm">
                        {new Date(trade.date).toLocaleDateString()}
                      </p>
                    </div>
                    <p className={trade.profit >= 0 ? 'text-[var(--status-success)]' : 'text-[var(--status-error)]'}>
                      {trade.profit >= 0 ? '+' : ''}€{trade.profit.toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Remove Follower */}
          {!showConfirm ? (
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full py-3 px-4 rounded-lg bg-[var(--status-error)]/10 text-[var(--status-error)] hover:bg-[var(--status-error)]/20 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <AlertTriangle size={20} />
              {t.dashboard.myFollowers.detail.removeFollower}
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-[var(--text-primary)] transition-colors duration-200 text-center">
                {t.dashboard.myFollowers.detail.confirmRemove}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirm(false)}
                  className="flex-1 py-3 px-4 rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors duration-200"
                >
                  {t.dashboard.myFollowers.detail.close}
                </button>
                <button
                  onClick={handleRemove}
                  disabled={removeFollower.isPending}
                  className="flex-1 py-3 px-4 rounded-lg bg-[var(--status-error)] text-white hover:bg-[var(--status-error)]/90 transition-colors duration-200 disabled:opacity-50"
                >
                  {removeFollower.isPending ? '...' : t.dashboard.myFollowers.detail.removeFollower}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
