import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Check } from 'lucide-react';

export function SettingsView() {
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('general');
  const [showSuccess, setShowSuccess] = useState(false);

  // Settings state
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [tradingAlerts, setTradingAlerts] = useState(true);
  const [newsUpdates, setNewsUpdates] = useState(false);
  const [publicProfile, setPublicProfile] = useState(true);
  const [showActivity, setShowActivity] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handleSaveChanges = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-6">
        {t.dashboard.settings.general.title}
      </h2>

      {/* Language */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.settings.general.language.label}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.settings.general.language.description}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          {['en', 'de', 'fa'].map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang as 'en' | 'de' | 'fa')}
              className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                language === lang
                  ? 'bg-[var(--primary-default)] text-white'
                  : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.settings.general.theme.label}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.settings.general.theme.description}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setTheme('light')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              theme === 'light'
                ? 'bg-[var(--primary-default)] text-white'
                : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
            }`}
          >
            {t.dashboard.settings.general.theme.light}
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              theme === 'dark'
                ? 'bg-[var(--primary-default)] text-white'
                : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
            }`}
          >
            {t.dashboard.settings.general.theme.dark}
          </button>
        </div>
      </div>

      {/* Currency */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.settings.general.currency.label}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.settings.general.currency.description}
            </p>
          </div>
          <select className="px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-200">
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-6">
        {t.dashboard.settings.notificationSettings.title}
      </h2>

      <ToggleSetting
        label={t.dashboard.settings.notificationSettings.email.label}
        description={t.dashboard.settings.notificationSettings.email.description}
        checked={emailNotifications}
        onChange={setEmailNotifications}
      />
      <ToggleSetting
        label={t.dashboard.settings.notificationSettings.push.label}
        description={t.dashboard.settings.notificationSettings.push.description}
        checked={pushNotifications}
        onChange={setPushNotifications}
      />
      <ToggleSetting
        label={t.dashboard.settings.notificationSettings.trading.label}
        description={t.dashboard.settings.notificationSettings.trading.description}
        checked={tradingAlerts}
        onChange={setTradingAlerts}
      />
      <ToggleSetting
        label={t.dashboard.settings.notificationSettings.news.label}
        description={t.dashboard.settings.notificationSettings.news.description}
        checked={newsUpdates}
        onChange={setNewsUpdates}
      />
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-6">
        {t.dashboard.settings.security.title}
      </h2>

      {/* Change Password */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.settings.security.password.label}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.settings.security.password.description}
            </p>
          </div>
          <button className="px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--primary-default)] transition-all duration-200">
            {t.dashboard.settings.security.password.button}
          </button>
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.settings.security.twoFactor.label}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.settings.security.twoFactor.description}
            </p>
          </div>
          <button
            onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              twoFactorEnabled
                ? 'bg-[var(--status-success)] text-white'
                : 'bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--primary-default)]'
            }`}
          >
            {twoFactorEnabled 
              ? t.dashboard.settings.security.twoFactor.enabled 
              : t.dashboard.settings.security.twoFactor.button}
          </button>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
              {t.dashboard.settings.security.sessions.label}
            </h3>
            <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
              {t.dashboard.settings.security.sessions.description}
            </p>
          </div>
          <button className="px-4 py-2 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--primary-default)] transition-all duration-200">
            {t.dashboard.settings.security.sessions.button}
          </button>
        </div>
      </div>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-6">
        {t.dashboard.settings.privacy.title}
      </h2>

      <ToggleSetting
        label={t.dashboard.settings.privacy.profile.label}
        description={t.dashboard.settings.privacy.profile.description}
        checked={publicProfile}
        onChange={setPublicProfile}
      />
      <ToggleSetting
        label={t.dashboard.settings.privacy.activity.label}
        description={t.dashboard.settings.privacy.activity.description}
        checked={showActivity}
        onChange={setShowActivity}
      />
      <ToggleSetting
        label={t.dashboard.settings.privacy.analytics.label}
        description={t.dashboard.settings.privacy.analytics.description}
        checked={analytics}
        onChange={setAnalytics}
      />
    </div>
  );

  return (
    <div className="max-w-5xl">
      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-[var(--border-divider)] overflow-x-auto">
        {['general', 'notifications', 'security', 'privacy'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-[14px] font-semibold border-b-2 transition-all duration-200 whitespace-nowrap ${
              activeTab === tab
                ? 'border-[var(--primary-default)] text-[var(--primary-default)]'
                : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t.dashboard.settings.tabs[tab as keyof typeof t.dashboard.settings.tabs]}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mb-8">
        {activeTab === 'general' && renderGeneralSettings()}
        {activeTab === 'notifications' && renderNotificationSettings()}
        {activeTab === 'security' && renderSecuritySettings()}
        {activeTab === 'privacy' && renderPrivacySettings()}
      </div>

      {/* Save Button */}
      <div className="flex items-center justify-between pt-6 border-t border-[var(--border-divider)]">
        {showSuccess && (
          <div className="flex items-center gap-2 text-[var(--status-success)]">
            <Check size={20} />
            <span>{t.dashboard.settings.changesSaved}</span>
          </div>
        )}
        <button
          onClick={handleSaveChanges}
          className="ml-auto px-6 py-3 rounded-lg bg-[var(--primary-default)] text-white hover:bg-[var(--primary-hover)] transition-all duration-200 font-semibold"
        >
          {t.dashboard.settings.saveChanges}
        </button>
      </div>
    </div>
  );
}

// Toggle Setting Component
interface ToggleSettingProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleSetting({ label, description, checked, onChange }: ToggleSettingProps) {
  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-colors duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-1">
            {label}
          </h3>
          <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
            {description}
          </p>
        </div>
        <button
          onClick={() => onChange(!checked)}
          className={`relative w-12 h-6 rounded-full transition-all duration-200 ${
            checked ? 'bg-[var(--primary-default)]' : 'bg-[var(--bg-tertiary)]'
          }`}
        >
          <div
            className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
              checked ? 'transform translate-x-6' : ''
            }`}
          />
        </button>
      </div>
    </div>
  );
}
