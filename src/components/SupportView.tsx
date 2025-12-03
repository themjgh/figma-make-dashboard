import { useTranslation } from '../hooks/useTranslation';
import { Search, BookOpen, TrendingUp, CreditCard, Shield, Mail, MessageCircle, Clock } from 'lucide-react';

export function SupportView() {
  const { t } = useTranslation();

  const categories = [
    {
      id: 'gettingStarted',
      icon: BookOpen,
      color: '#2262FF',
    },
    {
      id: 'trading',
      icon: TrendingUp,
      color: '#10b981',
    },
    {
      id: 'account',
      icon: CreditCard,
      color: '#f59e0b',
    },
    {
      id: 'security',
      icon: Shield,
      color: '#ef4444',
    },
  ];

  return (
    <div className="max-w-5xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-[var(--text-primary)] transition-colors duration-200 mb-3">
          {t.dashboard.support.title}
        </h1>
        <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[18px]">
          {t.dashboard.support.subtitle}
        </p>
      </div>

      {/* Search */}
      <div className="mb-12">
        <div className="relative max-w-2xl mx-auto">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
          <input
            type="text"
            placeholder={t.dashboard.support.searchPlaceholder}
            className="w-full pl-12 pr-4 py-4 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all duration-200 focus:border-[var(--primary-default)] focus:outline-none"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {categories.map((category) => {
          const Icon = category.icon;
          const categoryKey = category.id as keyof typeof t.dashboard.support.categories;
          const categoryData = t.dashboard.support.categories[categoryKey];
          
          return (
            <div
              key={category.id}
              className="bg-[var(--bg-secondary)] border border-[var(--border-default)] rounded-xl p-6 transition-all duration-200 hover:border-[var(--primary-default)] cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-200"
                  style={{ backgroundColor: `${category.color}15` }}
                >
                  <Icon size={24} style={{ color: category.color }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-[var(--text-primary)] transition-colors duration-200 mb-2 group-hover:text-[var(--primary-default)]">
                    {categoryData.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] transition-colors duration-200 text-[14px]">
                    {categoryData.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Contact Support */}
      <div className="bg-gradient-to-br from-[#2262FF]/10 to-[#4A7FFF]/10 border border-[#2262FF]/30 rounded-xl p-8 transition-colors duration-200">
        <div className="text-center mb-8">
          <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-2">
            {t.dashboard.support.contact.title}
          </h2>
          <p className="text-[var(--text-secondary)] transition-colors duration-200">
            {t.dashboard.support.contact.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {/* Email Support */}
          <button className="flex items-center justify-center gap-3 px-6 py-4 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--primary-default)] transition-all duration-200">
            <Mail size={20} className="text-[var(--primary-default)]" />
            <span className="font-semibold">{t.dashboard.support.contact.email}</span>
          </button>

          {/* Live Chat */}
          <button className="flex items-center justify-center gap-3 px-6 py-4 rounded-lg bg-[#2262FF] text-white hover:bg-[#366BEA] transition-all duration-200">
            <MessageCircle size={20} />
            <span className="font-semibold">{t.dashboard.support.contact.chat}</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-6 text-[var(--text-secondary)] transition-colors duration-200">
          <Clock size={16} />
          <span className="text-[14px]">{t.dashboard.support.contact.hours}</span>
        </div>
      </div>
    </div>
  );
}
