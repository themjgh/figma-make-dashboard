import { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useAuth } from '../contexts/AuthContext';
import { LanguageSelector } from './LanguageSelector';
import { UserDropdown } from './UserDropdown';
import { NotificationDropdown } from './NotificationDropdown';
import { ArrowLeft } from 'lucide-react';
import { DashboardSidebar } from './DashboardSidebar';
import { LoadingScreen } from './LoadingScreen';
import { DashboardView } from './DashboardView';
import { ProfileOverview } from './ProfileOverview';
import { TraderDetailView } from './TraderDetailView';
import { SignalDetailView } from './SignalDetailView';
import { FeedView } from './FeedView';
import { TradersHubView } from './TradersHubView';
import { MyFollowersView } from './MyFollowersView';
import { NotificationsView } from './NotificationsView';
import { SupportView } from './SupportView';
import { SettingsView } from './SettingsView';
import { InvestorDashboardView } from './InvestorDashboardView';
import { AutoTradeSettings } from './AutoTradeSettings';

interface DashboardProps {
  onLogout: () => Promise<void>;
  onNavigateToUpgrade?: () => void;
}

export function Dashboard({ onLogout, onNavigateToUpgrade }: DashboardProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTraderId, setSelectedTraderId] = useState<string | null>(null);
  const [selectedSignalId, setSelectedSignalId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInvestorView, setIsInvestorView] = useState(false);

  useEffect(() => {
    // Show loading screen for 1.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleLogout = async () => {
    await onLogout();
  };

  const getTabLabel = (tabId: string) => {
    const labels: Record<string, string> = {
      'dashboard': t.dashboard.nav.dashboard,
      'profile': t.dashboard.nav.profileOverview,
      'feed': t.dashboard.nav.feed,
      'traders-hub': t.dashboard.nav.tradersHub,
      'notifications': t.dashboard.nav.notifications,
      'support': t.dashboard.nav.support,
      'settings': t.dashboard.nav.settings,
      'investor-dashboard': t.dashboard.nav.investorDashboard,
      'auto-trade-settings': t.autoTrade.title,
    };
    return labels[tabId] || t.dashboard.nav.dashboard;
  };

  const handleViewToggle = () => {
    const newIsInvestorView = !isInvestorView;
    setIsInvestorView(newIsInvestorView);
    // Reset to main dashboard when switching views
    if (newIsInvestorView) {
      setActiveTab('investor-dashboard');
    } else {
      setActiveTab('dashboard');
    }
    // Clear any selected trader
    setSelectedTraderId(null);
  };

  const handleViewTrader = (traderId: string) => {
    setSelectedTraderId(traderId);
    setSelectedSignalId(null);
    setActiveTab('trader-detail');
  };

  const handleViewSignal = (signalId: string) => {
    setSelectedSignalId(signalId);
    setSelectedTraderId(null);
    setActiveTab('signal-detail');
  };

  const handleBackToDashboard = () => {
    setSelectedTraderId(null);
    setSelectedSignalId(null);
    setActiveTab(isInvestorView ? 'investor-dashboard' : 'dashboard');
  };

  const handleBackToFeed = () => {
    setSelectedSignalId(null);
    setActiveTab('feed');
  };

  const renderContent = () => {
    // Show trader detail if traderId is selected
    if (activeTab === 'trader-detail' && selectedTraderId) {
      return (
        <TraderDetailView 
          traderId={selectedTraderId} 
          onNavigateToAutoTradeSettings={() => setActiveTab('auto-trade-settings')}
        />
      );
    }

    // Show signal detail if signalId is selected
    if (activeTab === 'signal-detail' && selectedSignalId) {
      return (
        <SignalDetailView 
          signalId={selectedSignalId} 
          onBack={handleBackToFeed}
          onViewTrader={handleViewTrader}
        />
      );
    }

    // Profile, notifications, support, settings are accessible in both views
    if (activeTab === 'profile') {
      return <ProfileOverview />;
    }
    if (activeTab === 'notifications') {
      return <NotificationsView />;
    }
    if (activeTab === 'support') {
      return <SupportView />;
    }
    if (activeTab === 'settings') {
      return <SettingsView />;
    }
    if (activeTab === 'auto-trade-settings') {
      return <AutoTradeSettings />;
    }

    // Investor view only has investor dashboard
    if (isInvestorView) {
      return <InvestorDashboardView />;
    }

    // Trader view navigation
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onViewTrader={handleViewTrader} />;
      case 'feed':
        return <FeedView onViewSignal={handleViewSignal} />;
      case 'traders-hub':
        return <TradersHubView onViewTrader={handleViewTrader} />;
      case 'my-followers':
        return <MyFollowersView />;
      default:
        return <DashboardView onViewTrader={handleViewTrader} />;
    }
  };

  // Show loading screen
  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] transition-colors duration-200 flex">
      <DashboardSidebar 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onUpgradeClick={onNavigateToUpgrade}
        isInvestorView={isInvestorView}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-[var(--bg-primary)] border-b border-[var(--border-divider)] p-4 lg:p-6 flex items-center justify-between transition-colors duration-200">
          <div className="flex-1 lg:ml-16 flex items-center gap-4">
            {(activeTab === 'trader-detail' || activeTab === 'signal-detail') && (
              <button
                onClick={activeTab === 'signal-detail' ? handleBackToFeed : handleBackToDashboard}
                className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border-default)] hover:border-[var(--primary-default)] hover:bg-[var(--bg-tertiary)] text-[var(--text-primary)] transition-all duration-200"
              >
                <ArrowLeft size={20} />
                <span className="hidden sm:inline">{t.dashboard.nav.back}</span>
              </button>
            )}
            <h1 className="text-[var(--text-primary)] transition-colors duration-200">
              {activeTab === 'trader-detail' 
                ? t.dashboard.nav.traderProfile
                : activeTab === 'signal-detail'
                ? t.dashboard.signalDetail.title 
                : isInvestorView && activeTab === 'investor-dashboard'
                  ? t.dashboard.nav.investorDashboard
                  : getTabLabel(activeTab)}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSelector />
            <NotificationDropdown />
            {user && (
              <UserDropdown 
                user={user}
                onProfileClick={() => setActiveTab('profile')}
                onLogout={handleLogout}
                isInvestorView={isInvestorView}
                onViewToggle={handleViewToggle}
              />
            )}
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}