import { useState, useRef, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { Bell, TrendingUp, AlertCircle, UserPlus, Info, Check, X } from 'lucide-react';

export function NotificationDropdown() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const notifications = [
    {
      id: '1',
      type: 'trade',
      title: 'New Signal Alert',
      message: 'BTC/USD Long position opened at $42,500',
      time: '5 min ago',
      read: false,
    },
    {
      id: '2',
      type: 'follower',
      title: 'New Follower',
      message: 'John Smith started following you',
      time: '1 hour ago',
      read: false,
    },
    {
      id: '3',
      type: 'alert',
      title: 'Risk Warning',
      message: 'Your portfolio volatility has increased',
      time: '2 hours ago',
      read: false,
    },
    {
      id: '4',
      type: 'update',
      title: 'System Update',
      message: 'New features available in your dashboard',
      time: '1 day ago',
      read: true,
    },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'trade':
        return <TrendingUp size={18} className="text-[var(--status-success)]" />;
      case 'follower':
        return <UserPlus size={18} className="text-[var(--primary-default)]" />;
      case 'alert':
        return <AlertCircle size={18} className="text-[var(--status-warning)]" />;
      default:
        return <Info size={18} className="text-[var(--text-tertiary)]" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Notification Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
        aria-label={t.dashboard.nav.notifications}
      >
        <Bell size={20} className="text-[var(--text-secondary)]" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--status-error)] text-white text-xs rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 lg:w-96 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl shadow-2xl transition-colors duration-200 z-50">
          {/* Header */}
          <div className="p-4 border-b border-[var(--border-divider)] flex items-center justify-between">
            <div>
              <h3 className="text-[var(--text-primary)] transition-colors duration-200">
                {t.dashboard.nav.notifications}
              </h3>
              <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm">
                {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
            >
              <X size={18} className="text-[var(--text-secondary)]" />
            </button>
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <Bell size={48} className="mx-auto mb-4 text-[var(--text-tertiary)]" />
                <p className="text-[var(--text-secondary)] transition-colors duration-200">
                  {t.dashboard.notifications.empty}
                </p>
              </div>
            ) : (
              notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-[var(--border-divider)] hover:bg-[var(--bg-tertiary)] transition-colors duration-200 cursor-pointer ${
                    !notification.read ? 'bg-[var(--primary-default)]/5' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-[var(--text-primary)] transition-colors duration-200 text-sm">
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-[var(--primary-default)] rounded-full flex-shrink-0 mt-1"></span>
                        )}
                      </div>
                      <p className="text-[var(--text-secondary)] transition-colors duration-200 text-sm mt-1">
                        {notification.message}
                      </p>
                      <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-xs mt-1">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="p-3 border-t border-[var(--border-divider)] flex items-center justify-between gap-2">
              <button
                onClick={() => {/* Mark all as read */}}
                className="flex-1 text-[var(--primary-default)] hover:text-[var(--primary-hover)] transition-colors duration-200 text-sm py-2 px-3 rounded-lg hover:bg-[var(--bg-tertiary)]"
              >
                <div className="flex items-center justify-center gap-2">
                  <Check size={16} />
                  {t.dashboard.notifications.markAllRead}
                </div>
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  // Navigate to full notifications view
                }}
                className="flex-1 text-[var(--text-primary)] hover:text-[var(--primary-default)] transition-colors duration-200 text-sm py-2 px-3 rounded-lg hover:bg-[var(--bg-tertiary)]"
              >
                {t.dashboard.notifications.viewAll || 'View All'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
