import { useState, useRef, useEffect } from 'react';
import { User as UserIcon, LogOut, ChevronDown, TrendingUp, BarChart3 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import type { User } from '../types/api';

interface UserDropdownProps {
  user: User;
  onProfileClick: () => void;
  onLogout: () => void;
  isInvestorView?: boolean;
  onViewToggle?: () => void;
}

export function UserDropdown({ user, onProfileClick, onLogout, isInvestorView = false, onViewToggle }: UserDropdownProps) {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleProfileClick = () => {
    onProfileClick();
    setIsOpen(false);
  };

  const handleLogoutClick = () => {
    onLogout();
    setIsOpen(false);
  };

  const handleViewToggle = () => {
    if (onViewToggle) {
      onViewToggle();
    }
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] hover:border-[var(--primary-default)] hover:bg-[var(--bg-tertiary)] transition-all duration-200"
      >
        <img
          src={user.avatar}
          alt={user.name}
          className="w-8 h-8 rounded-full"
        />
        <span className="hidden md:block text-[var(--text-primary)] transition-colors duration-200">
          {user.name}
        </span>
        <ChevronDown
          size={16}
          className={`text-[var(--text-secondary)] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-lg shadow-lg overflow-hidden transition-colors duration-200 z-50">
          {/* User Info Section */}
          <div className="px-4 py-3 border-b border-[var(--border-divider)]">
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="text-[var(--text-primary)] transition-colors duration-200">
                  {user.name}
                </p>
                <p className="text-[var(--text-secondary)] transition-colors duration-200">
                  {user.email}
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            <button
              onClick={handleProfileClick}
              className="w-full flex items-center gap-3 px-4 py-3 text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all duration-200"
            >
              <UserIcon size={18} />
              <span>{t.dashboard.nav.profileOverview}</span>
            </button>
            
            {/* View Toggle */}
            {onViewToggle && (
              <>
                <div className="my-1 border-t border-[var(--border-divider)]"></div>
                <button
                  onClick={handleViewToggle}
                  className="w-full flex items-center gap-3 px-4 py-3 text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all duration-200"
                >
                  {isInvestorView ? (
                    <>
                      <BarChart3 size={18} className="text-[var(--primary-default)]" />
                      <span>{t.dashboard.nav.switchToTrader}</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp size={18} className="text-[var(--primary-default)]" />
                      <span>{t.dashboard.nav.switchToInvestor}</span>
                    </>
                  )}
                </button>
                <div className="my-1 border-t border-[var(--border-divider)]"></div>
              </>
            )}
            
            <button
              onClick={handleLogoutClick}
              className="w-full flex items-center gap-3 px-4 py-3 text-[var(--status-error)] hover:bg-[var(--bg-tertiary)] transition-all duration-200"
            >
              <LogOut size={18} />
              <span>{t.dashboard.nav.logOut}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
