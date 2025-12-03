import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { Bell, TrendingUp, AlertCircle, UserPlus, Info, Check } from 'lucide-react';

export function NotificationsView() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('all');

  const notifications = [
    {
      id: '1',
      type: 'trade',
      title: 'New trading signal from David Chen',
      message: 'BTC/USD Long position opened at $45,230',
      time: '5 minutes ago',
      read: false,
      icon: TrendingUp,
    },
    {
      id: '2',
      type: 'alert',
      title: 'Price alert triggered',
      message: 'ETH/USD reached your target price of $3,200',
      time: '1 hour ago',
      read: false,
      icon: AlertCircle,
    },
    {
      id: '3',
      type: 'follow',
      title: 'New follower',
      message: 'Emma Wilson started following you',
      time: '3 hours ago',
      read: true,
      icon: UserPlus,
    },
    {
      id: '4',
      type: 'update',
      title: 'Platform update',
      message: 'New features available in the Pro plan',
      time: '1 day ago',
      read: true,
      icon: Info,
    },
  ];

  const filteredNotifications = activeTab === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === activeTab || (activeTab === 'trades' && n.type === 'trade') || (activeTab === 'alerts' && n.type === 'alert') || (activeTab === 'updates' && n.type === 'update'));

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-[var(--text-secondary)] transition-colors duration-200">
            {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
          </p>
        </div>
        <button className="text-[var(--primary-default)] hover:text-[var(--primary-hover)] transition-colors duration-200 text-[14px] font-semibold">
          {t.dashboard.notifications.markAllRead}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-[var(--border-divider)] overflow-x-auto">
        {['all', 'trades', 'alerts', 'updates'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-[14px] font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
              activeTab === tab
                ? 'border-[var(--primary-default)] text-[var(--primary-default)]'
                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.dashboard.notifications.tabs[tab as keyof typeof t.dashboard.notifications.tabs]}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-16 bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl transition-colors duration-200">
            <Bell size={48} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
              {t.dashboard.notifications.empty}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200">
              {t.dashboard.notifications.emptyDescription}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-4 transition-all duration-200 hover:border-[var(--primary-default)] cursor-pointer ${
                !notification.read ? 'bg-[var(--primary-default)]/5' : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  !notification.read 
                    ? 'bg-[var(--primary-default)]/10' 
                    : 'bg-[var(--bg-tertiary)]'
                } transition-colors duration-200`}>
                  <notification.icon 
                    size={20} 
                    className={!notification.read ? 'text-[var(--primary-default)]' : 'text-[var(--text-tertiary)]'} 
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-[var(--text-primary)] transition-colors duration-200 font-semibold">
                      {notification.title}
                    </h3>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-[var(--primary-default)] mt-2 flex-shrink-0"></div>
                    )}
                  </div>
                  <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px] mb-2">
                    {notification.message}
                  </p>
                  <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-[12px]">
                    {notification.time}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
