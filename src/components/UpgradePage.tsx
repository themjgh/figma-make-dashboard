import { useTranslation } from '../hooks/useTranslation';
import { useAuth } from '../contexts/AuthContext';
import { usePricing } from '../hooks/usePricing';
import { LanguageSelector } from './LanguageSelector';
import { DashboardSidebar } from './DashboardSidebar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Check } from 'lucide-react';

interface UpgradePageProps {
  onNavigateToDashboard?: () => void;
  onLogout?: () => void;
}

export function UpgradePage({ onNavigateToDashboard, onLogout }: UpgradePageProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { data, isLoading, error } = usePricing();

  const handleLogout = async () => {
    if (onLogout) {
      await onLogout();
    }
  };

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)] transition-colors duration-200">
      <DashboardSidebar 
        activeTab="upgrade"
        onTabChange={onNavigateToDashboard}
        onLogout={handleLogout}
        onUpgradeClick={onNavigateToDashboard}
      />
      
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-[var(--bg-primary)] border-b border-[var(--border-divider)] p-4 lg:p-6 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 lg:ml-16">
            <h1 className="text-[var(--text-primary)] transition-colors duration-200">
              {t.upgrade.title}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSelector />
            {user && (
              <div className="flex items-center gap-3 px-4 py-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)]">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="hidden md:block text-[var(--text-primary)]">{user.name}</span>
              </div>
            )}
          </div>
        </header>

        <div className="w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="max-w-[1200px] mx-auto">
            {/* Hero Banner */}
            <div className="relative rounded-[24px] overflow-hidden mb-12 h-[200px] lg:h-[280px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758297679778-d308606a3f51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwbHV4dXJ5JTIwZ29sZHxlbnwxfHx8fDE3NjQyODc4MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Premium upgrade"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#4A7FFF]/90 via-[#7B5FFF]/80 to-[#9B4FFF]/70" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-white text-[28px] lg:text-[40px] font-bold mb-4">
                  {t.upgrade.title}
                </h2>
                <p className="text-white/90 text-[14px] lg:text-[16px] max-w-[700px] leading-[1.5]">
                  {t.upgrade.subtitle}
                </p>
              </div>
            </div>

            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="text-[var(--text-secondary)] transition-colors duration-200">
                  Loading pricing plans...
                </div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="flex items-center justify-center py-20">
                <div className="text-[var(--status-error)] transition-colors duration-200">
                  Failed to load pricing plans. Please try again.
                </div>
              </div>
            )}

            {/* Pricing Cards Grid */}
            {data && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {data.plans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative bg-[var(--bg-secondary)] border-2 rounded-[16px] p-6 lg:p-8 transition-all duration-200 hover:shadow-lg flex flex-col ${
                    plan.isPopular 
                      ? 'border-[var(--primary-default)] shadow-lg lg:scale-105' 
                      : 'border-[var(--border-default)] hover:border-[var(--primary-default)]'
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.isPopular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                      <span className="inline-block bg-[var(--primary-default)] text-white px-4 py-1.5 rounded-full text-[12px] font-semibold shadow-md">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="mb-6 pt-2">
                    <h3 className="text-[24px] font-bold text-[var(--text-primary)] mb-2 transition-colors duration-200">
                      {plan.name}
                    </h3>
                    <p className="text-[20px] font-semibold text-[var(--text-primary)] mb-3 transition-colors duration-200">
                      {plan.price}
                    </p>
                    <p className="text-[14px] text-[var(--text-secondary)] transition-colors duration-200">
                      {plan.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-[2px]">
                          <Check className="w-5 h-5 text-[var(--status-success)]" />
                        </div>
                        <span className="text-[14px] text-[var(--text-secondary)] leading-[1.5] transition-colors duration-200">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    className={`w-full py-3 px-4 rounded-[8px] font-semibold text-[14px] transition-all duration-200 ${
                      plan.isPopular
                        ? 'bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)]'
                        : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] border border-[var(--border-default)]'
                    }`}
                  >
                    {plan.buttonText}
                  </button>
                </div>
              ))}
            </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
