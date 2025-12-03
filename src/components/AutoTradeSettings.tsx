import { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useAccounts } from '../hooks/useAccounts';
import { useAutoTradeSettings, useUpdateAutoTradeSettings } from '../hooks/useAutoTrade';
import { toast } from 'sonner@2.0.3';
import {
  TrendingUp,
  Shield,
  Filter,
  Users,
  Zap,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Check,
} from 'lucide-react';
import type {
  PositionSizeType,
  Market,
  SignalType,
} from '../types/api';

export function AutoTradeSettings() {
  const { t } = useTranslation();
  const { data: accounts, isLoading: accountsLoading } = useAccounts();
  const updateSettings = useUpdateAutoTradeSettings();

  // Selected account
  const [selectedAccountId, setSelectedAccountId] = useState<string>('');
  
  // Fetch settings for selected account
  const { data: currentSettings, isLoading: settingsLoading } = useAutoTradeSettings(selectedAccountId);

  // Form state
  const [enabled, setEnabled] = useState(false);
  const [positionSizeType, setPositionSizeType] = useState<PositionSizeType>('percentage');
  const [fixedAmount, setFixedAmount] = useState(100);
  const [percentageOfBalance, setPercentageOfBalance] = useState(5);
  const [riskPercentage, setRiskPercentage] = useState(1);
  const [maxOpenTrades, setMaxOpenTrades] = useState(5);
  const [maxDailyTrades, setMaxDailyTrades] = useState(10);
  const [maxDrawdownPercent, setMaxDrawdownPercent] = useState(15);
  const [stopLossMultiplier, setStopLossMultiplier] = useState(1.0);
  const [takeProfitMultiplier, setTakeProfitMultiplier] = useState(1.0);
  const [maxSlippagePercent, setMaxSlippagePercent] = useState(1.0);
  const [minRiskReward, setMinRiskReward] = useState(1.5);
  const [minConfidence, setMinConfidence] = useState(70);
  const [allowedMarkets, setAllowedMarkets] = useState<Market[]>(['crypto', 'forex']);
  const [allowedSignalTypes, setAllowedSignalTypes] = useState<SignalType[]>(['BUY_LONG', 'SELL_SHORT']);
  const [followSpecificTraders, setFollowSpecificTraders] = useState(true);
  const [minTraderWinRate, setMinTraderWinRate] = useState(65);
  const [minTraderFollowers, setMinTraderFollowers] = useState(100);
  const [useTrailingStop, setUseTrailingStop] = useState(false);
  const [trailingStopPercent, setTrailingStopPercent] = useState(2.0);
  const [partialTakeProfits, setPartialTakeProfits] = useState(true);
  const [reinvestProfits, setReinvestProfits] = useState(false);

  // Section expansion state
  const [expandedSections, setExpandedSections] = useState({
    account: true,
    positionSizing: true,
    riskManagement: false,
    filters: false,
    traderFilters: false,
    advanced: false,
  });

  // Load settings when account changes
  useEffect(() => {
    if (currentSettings) {
      setEnabled(currentSettings.enabled);
      setPositionSizeType(currentSettings.positionSizeType);
      setFixedAmount(currentSettings.fixedAmount || 100);
      setPercentageOfBalance(currentSettings.percentageOfBalance || 5);
      setRiskPercentage(currentSettings.riskPercentage || 1);
      setMaxOpenTrades(currentSettings.maxOpenTrades);
      setMaxDailyTrades(currentSettings.maxDailyTrades);
      setMaxDrawdownPercent(currentSettings.maxDrawdownPercent);
      setStopLossMultiplier(currentSettings.stopLossMultiplier);
      setTakeProfitMultiplier(currentSettings.takeProfitMultiplier);
      setMaxSlippagePercent(currentSettings.maxSlippagePercent);
      setMinRiskReward(currentSettings.minRiskReward || 1.5);
      setMinConfidence(currentSettings.minConfidence || 70);
      setAllowedMarkets(currentSettings.allowedMarkets);
      setAllowedSignalTypes(currentSettings.allowedSignalTypes);
      setFollowSpecificTraders(currentSettings.followSpecificTraders);
      setMinTraderWinRate(currentSettings.minTraderWinRate || 65);
      setMinTraderFollowers(currentSettings.minTraderFollowers || 100);
      setUseTrailingStop(currentSettings.useTrailingStop);
      setTrailingStopPercent(currentSettings.trailingStopPercent || 2.0);
      setPartialTakeProfits(currentSettings.partialTakeProfits);
      setReinvestProfits(currentSettings.reinvestProfits);
    }
  }, [currentSettings]);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSave = async () => {
    if (!selectedAccountId) {
      toast.error(t.autoTrade.warnings.noAccount);
      return;
    }

    try {
      await updateSettings.mutateAsync({
        accountId: selectedAccountId,
        enabled,
        positionSizeType,
        fixedAmount: positionSizeType === 'fixed' ? fixedAmount : undefined,
        percentageOfBalance: positionSizeType === 'percentage' ? percentageOfBalance : undefined,
        riskPercentage: positionSizeType === 'risk_based' ? riskPercentage : undefined,
        maxOpenTrades,
        maxDailyTrades,
        maxDrawdownPercent,
        stopLossMultiplier,
        takeProfitMultiplier,
        minRiskReward,
        minConfidence,
        allowedMarkets,
        excludedMarkets: [],
        allowedSignalTypes,
        maxSlippagePercent,
        followSpecificTraders,
        minTraderWinRate,
        minTraderFollowers,
        useTrailingStop,
        trailingStopPercent: useTrailingStop ? trailingStopPercent : undefined,
        partialTakeProfits,
        reinvestProfits,
      });

      toast.success(t.autoTrade.messages.saveSuccess);
    } catch (error) {
      toast.error(t.autoTrade.messages.saveError);
    }
  };

  const toggleMarket = (market: Market) => {
    setAllowedMarkets(prev =>
      prev.includes(market) ? prev.filter(m => m !== market) : [...prev, market]
    );
  };

  const toggleSignalType = (type: SignalType) => {
    setAllowedSignalTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const selectedAccount = accounts?.accounts.find(acc => acc.id === selectedAccountId);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
          {t.autoTrade.title}
        </h2>
        <p className="text-[var(--text-secondary)] transition-colors duration-200">
          {t.autoTrade.subtitle}
        </p>
      </div>

      {/* Account Selection */}
      <Section
        icon={<TrendingUp size={20} />}
        title={t.autoTrade.sections.account.title}
        description={t.autoTrade.sections.account.description}
        expanded={expandedSections.account}
        onToggle={() => toggleSection('account')}
      >
        {accountsLoading ? (
          <div className="text-[var(--text-secondary)] transition-colors duration-200">Loading accounts...</div>
        ) : accounts && accounts.accounts.length > 0 ? (
          <div className="space-y-4">
            <select
              value={selectedAccountId}
              onChange={(e) => setSelectedAccountId(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-200 focus:outline-none focus:border-[var(--primary-default)]"
            >
              <option value="">{t.autoTrade.selectAccountPlaceholder}</option>
              {accounts.accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name} - {account.exchange} ({account.balance.toLocaleString()} {account.currency})
                </option>
              ))}
            </select>

            {selectedAccount && (
              <div className="flex items-center justify-between p-4 bg-[var(--bg-tertiary)] rounded-lg transition-colors duration-200">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${selectedAccount.status === 'active' ? 'bg-[var(--status-success)]' : 'bg-[var(--status-error)]'}`} />
                  <span className="text-[var(--text-primary)] transition-colors duration-200">
                    {enabled ? t.autoTrade.status.enabled : t.autoTrade.status.disabled}
                  </span>
                </div>
                <button
                  onClick={() => setEnabled(!enabled)}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                    enabled
                      ? 'bg-[var(--status-error)] hover:bg-[var(--status-error)]/80 text-white'
                      : 'bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white'
                  }`}
                >
                  {enabled ? t.autoTrade.buttons.disable : t.autoTrade.buttons.enable}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-4">{t.autoTrade.noAccounts}</p>
            <button className="px-4 py-2 bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white rounded-lg transition-all duration-200">
              {t.autoTrade.connectAccount}
            </button>
          </div>
        )}
      </Section>

      {/* Position Sizing */}
      {selectedAccountId && (
        <Section
          icon={<TrendingUp size={20} />}
          title={t.autoTrade.sections.positionSizing.title}
          description={t.autoTrade.sections.positionSizing.description}
          expanded={expandedSections.positionSizing}
          onToggle={() => toggleSection('positionSizing')}
        >
          <div className="space-y-4">
            <div>
              <label className="block text-[var(--text-primary)] transition-colors duration-200 mb-2">
                {t.autoTrade.sections.positionSizing.type.label}
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(['fixed', 'percentage', 'risk_based'] as PositionSizeType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setPositionSizeType(type)}
                    className={`p-4 rounded-lg border transition-all duration-200 ${
                      positionSizeType === type
                        ? 'bg-[var(--primary-default)] border-[var(--primary-default)] text-white'
                        : 'bg-[var(--bg-tertiary)] border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--primary-default)]'
                    }`}
                  >
                    {t.autoTrade.sections.positionSizing.type[type]}
                  </button>
                ))}
              </div>
            </div>

            {positionSizeType === 'fixed' && (
              <InputField
                label={t.autoTrade.sections.positionSizing.fixedAmount}
                value={fixedAmount}
                onChange={setFixedAmount}
                type="number"
                min={1}
                step={10}
                suffix={selectedAccount?.currency}
                help={t.autoTrade.sections.positionSizing.help.fixed}
              />
            )}

            {positionSizeType === 'percentage' && (
              <InputField
                label={t.autoTrade.sections.positionSizing.percentageOfBalance}
                value={percentageOfBalance}
                onChange={setPercentageOfBalance}
                type="number"
                min={0.1}
                max={100}
                step={0.5}
                suffix="%"
                help={t.autoTrade.sections.positionSizing.help.percentage}
              />
            )}

            {positionSizeType === 'risk_based' && (
              <InputField
                label={t.autoTrade.sections.positionSizing.riskPercentage}
                value={riskPercentage}
                onChange={setRiskPercentage}
                type="number"
                min={0.1}
                max={5}
                step={0.1}
                suffix="%"
                help={t.autoTrade.sections.positionSizing.help.riskBased}
              />
            )}
          </div>
        </Section>
      )}

      {/* Risk Management */}
      {selectedAccountId && (
        <Section
          icon={<Shield size={20} />}
          title={t.autoTrade.sections.riskManagement.title}
          description={t.autoTrade.sections.riskManagement.description}
          expanded={expandedSections.riskManagement}
          onToggle={() => toggleSection('riskManagement')}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label={t.autoTrade.sections.riskManagement.maxOpenTrades}
              value={maxOpenTrades}
              onChange={setMaxOpenTrades}
              type="number"
              min={1}
              max={20}
              help={t.autoTrade.sections.riskManagement.help.maxOpenTrades}
            />
            <InputField
              label={t.autoTrade.sections.riskManagement.maxDailyTrades}
              value={maxDailyTrades}
              onChange={setMaxDailyTrades}
              type="number"
              min={1}
              max={50}
              help={t.autoTrade.sections.riskManagement.help.maxDailyTrades}
            />
            <InputField
              label={t.autoTrade.sections.riskManagement.maxDrawdown}
              value={maxDrawdownPercent}
              onChange={setMaxDrawdownPercent}
              type="number"
              min={5}
              max={50}
              suffix="%"
              help={t.autoTrade.sections.riskManagement.help.maxDrawdown}
            />
            <InputField
              label={t.autoTrade.sections.riskManagement.stopLossMultiplier}
              value={stopLossMultiplier}
              onChange={setStopLossMultiplier}
              type="number"
              min={0.5}
              max={2}
              step={0.1}
              help={t.autoTrade.sections.riskManagement.help.stopLossMultiplier}
            />
            <InputField
              label={t.autoTrade.sections.riskManagement.takeProfitMultiplier}
              value={takeProfitMultiplier}
              onChange={setTakeProfitMultiplier}
              type="number"
              min={0.5}
              max={2}
              step={0.1}
              help={t.autoTrade.sections.riskManagement.help.takeProfitMultiplier}
            />
            <InputField
              label={t.autoTrade.sections.riskManagement.maxSlippage}
              value={maxSlippagePercent}
              onChange={setMaxSlippagePercent}
              type="number"
              min={0.1}
              max={5}
              step={0.1}
              suffix="%"
              help={t.autoTrade.sections.riskManagement.help.maxSlippage}
            />
          </div>
        </Section>
      )}

      {/* Signal Filters */}
      {selectedAccountId && (
        <Section
          icon={<Filter size={20} />}
          title={t.autoTrade.sections.filters.title}
          description={t.autoTrade.sections.filters.description}
          expanded={expandedSections.filters}
          onToggle={() => toggleSection('filters')}
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label={t.autoTrade.sections.filters.minRiskReward}
                value={minRiskReward}
                onChange={setMinRiskReward}
                type="number"
                min={0.5}
                max={10}
                step={0.1}
                help={t.autoTrade.sections.filters.help.minRiskReward}
              />
              <InputField
                label={t.autoTrade.sections.filters.minConfidence}
                value={minConfidence}
                onChange={setMinConfidence}
                type="number"
                min={0}
                max={100}
                suffix="%"
                help={t.autoTrade.sections.filters.help.minConfidence}
              />
            </div>

            <div>
              <label className="block text-[var(--text-primary)] transition-colors duration-200 mb-3">
                {t.autoTrade.sections.filters.allowedMarkets}
              </label>
              <div className="flex flex-wrap gap-2">
                {(['crypto', 'forex', 'stocks', 'commodities'] as Market[]).map((market) => (
                  <button
                    key={market}
                    onClick={() => toggleMarket(market)}
                    className={`px-4 py-2 rounded-lg border transition-all duration-200 flex items-center gap-2 ${
                      allowedMarkets.includes(market)
                        ? 'bg-[var(--primary-default)] border-[var(--primary-default)] text-white'
                        : 'bg-[var(--bg-tertiary)] border-[var(--border-default)] text-[var(--text-primary)]'
                    }`}
                  >
                    {allowedMarkets.includes(market) && <Check size={16} />}
                    {t.autoTrade.sections.filters.markets[market]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[var(--text-primary)] transition-colors duration-200 mb-3">
                {t.autoTrade.sections.filters.allowedSignalTypes}
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => toggleSignalType('BUY_LONG')}
                  className={`px-4 py-2 rounded-lg border transition-all duration-200 flex items-center gap-2 ${
                    allowedSignalTypes.includes('BUY_LONG')
                      ? 'bg-[var(--status-success)] border-[var(--status-success)] text-white'
                      : 'bg-[var(--bg-tertiary)] border-[var(--border-default)] text-[var(--text-primary)]'
                  }`}
                >
                  {allowedSignalTypes.includes('BUY_LONG') && <Check size={16} />}
                  {t.autoTrade.sections.filters.signalTypes.buyLong}
                </button>
                <button
                  onClick={() => toggleSignalType('SELL_SHORT')}
                  className={`px-4 py-2 rounded-lg border transition-all duration-200 flex items-center gap-2 ${
                    allowedSignalTypes.includes('SELL_SHORT')
                      ? 'bg-[var(--status-error)] border-[var(--status-error)] text-white'
                      : 'bg-[var(--bg-tertiary)] border-[var(--border-default)] text-[var(--text-primary)]'
                  }`}
                >
                  {allowedSignalTypes.includes('SELL_SHORT') && <Check size={16} />}
                  {t.autoTrade.sections.filters.signalTypes.sellShort}
                </button>
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Trader Filters */}
      {selectedAccountId && (
        <Section
          icon={<Users size={20} />}
          title={t.autoTrade.sections.traderFilters.title}
          description={t.autoTrade.sections.traderFilters.description}
          expanded={expandedSections.traderFilters}
          onToggle={() => toggleSection('traderFilters')}
        >
          <div className="space-y-4">
            <ToggleField
              label={t.autoTrade.sections.traderFilters.followSpecificTraders}
              value={followSpecificTraders}
              onChange={setFollowSpecificTraders}
              help={t.autoTrade.sections.traderFilters.followSpecificTradersHelp}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label={t.autoTrade.sections.traderFilters.minTraderWinRate}
                value={minTraderWinRate}
                onChange={setMinTraderWinRate}
                type="number"
                min={0}
                max={100}
                suffix="%"
                help={t.autoTrade.sections.traderFilters.help.minWinRate}
              />
              <InputField
                label={t.autoTrade.sections.traderFilters.minTraderFollowers}
                value={minTraderFollowers}
                onChange={setMinTraderFollowers}
                type="number"
                min={0}
                step={10}
                help={t.autoTrade.sections.traderFilters.help.minFollowers}
              />
            </div>
          </div>
        </Section>
      )}

      {/* Advanced Settings */}
      {selectedAccountId && (
        <Section
          icon={<Zap size={20} />}
          title={t.autoTrade.sections.advanced.title}
          description={t.autoTrade.sections.advanced.description}
          expanded={expandedSections.advanced}
          onToggle={() => toggleSection('advanced')}
        >
          <div className="space-y-4">
            <ToggleField
              label={t.autoTrade.sections.advanced.useTrailingStop}
              value={useTrailingStop}
              onChange={setUseTrailingStop}
              help={t.autoTrade.sections.advanced.help.trailingStop}
            />

            {useTrailingStop && (
              <InputField
                label={t.autoTrade.sections.advanced.trailingStopPercent}
                value={trailingStopPercent}
                onChange={setTrailingStopPercent}
                type="number"
                min={0.1}
                max={10}
                step={0.1}
                suffix="%"
                help={t.autoTrade.sections.advanced.help.trailingStopPercent}
              />
            )}

            <ToggleField
              label={t.autoTrade.sections.advanced.partialTakeProfits}
              value={partialTakeProfits}
              onChange={setPartialTakeProfits}
              help={t.autoTrade.sections.advanced.help.partialTakeProfits}
            />

            <ToggleField
              label={t.autoTrade.sections.advanced.reinvestProfits}
              value={reinvestProfits}
              onChange={setReinvestProfits}
              help={t.autoTrade.sections.advanced.help.reinvestProfits}
            />
          </div>
        </Section>
      )}

      {/* Warning */}
      {selectedAccountId && enabled && (
        <div className="bg-[var(--status-warning)]/10 border border-[var(--status-warning)] rounded-lg p-4 flex items-start gap-3 transition-colors duration-200">
          <AlertTriangle className="text-[var(--status-warning)] flex-shrink-0 mt-0.5" size={20} />
          <p className="text-[var(--text-primary)] transition-colors duration-200 text-sm">
            {t.autoTrade.warnings.needsReview}
          </p>
        </div>
      )}

      {/* Save Button */}
      {selectedAccountId && (
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={handleSave}
            disabled={updateSettings.isPending}
            className="px-6 py-3 rounded-lg bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <Check size={18} />
            {updateSettings.isPending ? 'Saving...' : t.autoTrade.buttons.save}
          </button>
        </div>
      )}
    </div>
  );
}

// Section Component
interface SectionProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
  expanded: boolean;
  onToggle: () => void;
}

function Section({ icon, title, description, children, expanded, onToggle }: SectionProps) {
  return (
    <div className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl overflow-hidden transition-colors duration-200">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-[var(--bg-tertiary)] transition-colors duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="text-[var(--primary-default)]">{icon}</div>
          <div className="text-left">
            <h3 className="text-[var(--text-primary)] transition-colors duration-200">{title}</h3>
            <p className="text-[var(--text-tertiary)] transition-colors duration-200 text-sm">{description}</p>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="text-[var(--text-tertiary)] transition-colors duration-200" size={20} />
        ) : (
          <ChevronDown className="text-[var(--text-tertiary)] transition-colors duration-200" size={20} />
        )}
      </button>

      {expanded && (
        <div className="px-6 pb-6 border-t border-[var(--border-divider)] transition-colors duration-200">
          <div className="pt-6">{children}</div>
        </div>
      )}
    </div>
  );
}

// InputField Component
interface InputFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  type?: 'number';
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  help?: string;
}

function InputField({
  label,
  value,
  onChange,
  type = 'number',
  min,
  max,
  step,
  suffix,
  help,
}: InputFieldProps) {
  return (
    <div>
      <label className="block text-[var(--text-primary)] transition-colors duration-200 mb-2">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="w-full px-4 py-3 rounded-lg bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-colors duration-200 focus:outline-none focus:border-[var(--primary-default)]"
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] transition-colors duration-200">
            {suffix}
          </span>
        )}
      </div>
      {help && <p className="mt-1 text-sm text-[var(--text-tertiary)] transition-colors duration-200">{help}</p>}
    </div>
  );
}

// ToggleField Component
interface ToggleFieldProps {
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  help?: string;
}

function ToggleField({ label, value, onChange, help }: ToggleFieldProps) {
  return (
    <div>
      <div className="flex items-center justify-between p-4 bg-[var(--bg-tertiary)] rounded-lg transition-colors duration-200">
        <label className="text-[var(--text-primary)] transition-colors duration-200">{label}</label>
        <button
          onClick={() => onChange(!value)}
          className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
            value ? 'bg-[var(--primary-default)]' : 'bg-[var(--border-default)]'
          }`}
        >
          <div
            className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
              value ? 'translate-x-6' : ''
            }`}
          />
        </button>
      </div>
      {help && <p className="mt-1 text-sm text-[var(--text-tertiary)] transition-colors duration-200">{help}</p>}
    </div>
  );
}
