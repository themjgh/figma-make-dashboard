import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useTheme } from '../contexts/ThemeContext';
import svgPaths from '../imports/svg-k63amx7z1f';
import {
  LayoutDashboard,
  Newspaper,
  Users,
  Bell,
  HelpCircle,
  Settings,
  Crown,
  Menu,
  X,
  TrendingUp,
  Zap,
  UserPlus,
} from 'lucide-react';

interface DashboardSidebarProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  onUpgradeClick?: () => void;
  isInvestorView?: boolean;
}

export function DashboardSidebar({ 
  activeTab = 'dashboard', 
  onTabChange, 
  onUpgradeClick,
  isInvestorView = false,
}: DashboardSidebarProps) {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Different navigation for investor view
  const investorNavigation = [
    { id: 'investor-dashboard', label: t.dashboard.nav.investorDashboard, icon: TrendingUp },
  ];

  const traderNavigation = [
    { id: 'dashboard', label: t.dashboard.nav.dashboard, icon: LayoutDashboard },
    { id: 'traders-hub', label: t.dashboard.nav.tradersHub, icon: Users },
    { id: 'feed', label: t.dashboard.nav.feed, icon: Newspaper },
    { id: 'my-followers', label: t.dashboard.nav.myFollowers, icon: UserPlus },
    { id: 'auto-trade-settings', label: t.dashboard.nav.autoTradeSettings, icon: Zap },
  ];

  const navigation = isInvestorView ? investorNavigation : traderNavigation;

  const bottomNavigation = [
    { id: 'support', label: t.dashboard.nav.support, icon: HelpCircle },
    { id: 'settings', label: t.dashboard.nav.settings, icon: Settings },
  ];

  const handleNavClick = (itemId: string) => {
    if (onTabChange) {
      onTabChange(itemId);
    }
    setIsSidebarOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-200"
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky lg:top-0 inset-y-0 left-0 z-40 w-64 h-screen bg-[var(--bg-secondary)] border-r border-[var(--border-default)] transition-all duration-300 flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo & Theme Toggle */}
        <div className="flex-none p-6 flex items-center justify-between border-b border-[var(--border-divider)]">
          <div className="flex items-center gap-2">
            <div className="h-[21.171px] relative shrink-0 w-[39px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 22">
                <g clipPath="url(#clip0_dashboard_logo)">
                  <path d={svgPaths.p3e70eb80} fill="var(--fill-0, #2262FF)" />
                  <path d={svgPaths.p3abb0900} fill="var(--fill-0, #2262FF)" />
                </g>
                <defs>
                  <clipPath id="clip0_dashboard_logo">
                    <rect fill="white" height="21.1714" width="39" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <span className="text-[var(--text-primary)] transition-colors duration-200">{t.nav.logo}</span>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
          >
            {theme === 'dark' ? '🌙' : '☀️'}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-none p-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-[var(--primary-default)]/10 text-[var(--primary-default)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Spacer to push bottom content down */}
        <div className="flex-1 min-h-0"></div>

        {/* Bottom Navigation */}
        <div className="flex-none p-4 space-y-1 border-t border-[var(--border-divider)]">
          {bottomNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] transition-all duration-200"
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Pro Upgrade Banner */}
        <div className="flex-none m-4 p-4 rounded-lg bg-gradient-to-br from-[#FFD700]/20 to-[#FFA500]/20 border border-[#FFD700]/30">
          <div className="flex items-center gap-2 mb-2">
            <Crown size={20} className="text-[#FFD700]" />
            <span className="text-[var(--text-primary)] transition-colors duration-200">{t.dashboard.nav.joinCommunity}</span>
          </div>
          {/* Rocket illustration */}
          <div className="my-4 flex justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#4A7FFF] to-[#7B5FFF] flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L4 10h6v10h4V10h6l-8-8z" fill="white"/>
              </svg>
            </div>
          </div>
          <button 
            onClick={onUpgradeClick}
            className="w-full px-4 py-2 rounded-lg bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white transition-colors duration-200"
          >
            {t.dashboard.nav.upgradeToPro}
          </button>
        </div>
      </aside>
    </>
  );
}