import { GetPricingPlansResponse, PricingPlan } from '../types/api';

class PricingService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getPricingPlans(): Promise<GetPricingPlansResponse> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    const locale = this.getLocale();
    let plans: PricingPlan[];

    if (locale === 'de') {
      plans = this.getMockPlansDE();
    } else if (locale === 'fa') {
      plans = this.getMockPlansFA();
    } else {
      plans = this.getMockPlansEN();
    }

    return { plans };
  }

  private getMockPlansEN(): PricingPlan[] {
    return [
      {
        id: 'starter',
        name: 'Starter',
        price: '$19/mo',
        description: 'For newcomers validating traders',
        features: [
          'Follow up to 3 traders',
          '1-1 Capirow profit/loss view on every signal',
          'Verified performance badges & rankings',
          'Daily email digest of new signals',
          'Basic filters (asset class, timeframe)',
          'Community leaderboard access',
        ],
        buttonText: 'Start with Starter',
        isPopular: false,
      },
      {
        id: 'pro',
        name: 'Pro',
        price: '$49/mo',
        description: 'For active followers who want deeper analytics',
        features: [
          'Follow up to 15 traders + multiple watchlists',
          'Real-time alerts (email & in-app) on new signals',
          'Cross-trader comparison to spot consistent winners',
          'What-if paper P&L simulator per signal',
          'CSV export of performance & history',
        ],
        buttonText: 'Upgrade to Pro',
        isPopular: true,
        badge: 'Most popular',
      },
      {
        id: 'elite',
        name: 'Elite',
        price: '$99/mo',
        description: 'For power users optimizing allocations',
        features: [
          'Unlimited traders & saved screeners',
          'Portfolio-level analytics across all followed traders',
          'Smart alerts (drawdown thresholds, volatility spikes, inactivity)',
          'Custom tags & notes, advanced filtering',
          'API & webhooks for integrations',
          'Early access to new features + concierge support',
        ],
        buttonText: 'Go Elite',
        isPopular: false,
      },
    ];
  }

  private getMockPlansDE(): PricingPlan[] {
    return [
      {
        id: 'starter',
        name: 'Starter',
        price: '19€/Monat',
        description: 'Für Neulinge, die Händler validieren',
        features: [
          'Bis zu 3 Händlern folgen',
          '1-1 Capirow Gewinn/Verlust-Ansicht bei jedem Signal',
          'Verifizierte Leistungsabzeichen & Rankings',
          'Täglicher E-Mail-Digest neuer Signale',
          'Grundlegende Filter (Anlageklasse, Zeitrahmen)',
          'Zugang zur Community-Bestenliste',
        ],
        buttonText: 'Mit Starter beginnen',
        isPopular: false,
      },
      {
        id: 'pro',
        name: 'Pro',
        price: '49€/Monat',
        description: 'Für aktive Follower mit tieferen Analysen',
        features: [
          'Bis zu 15 Händlern folgen + mehrere Watchlists',
          'Echtzeit-Benachrichtigungen (E-Mail & In-App) bei neuen Signalen',
          'Händlerübergreifender Vergleich zur Identifizierung konstanter Gewinner',
          'Was-wäre-wenn Paper-P&L-Simulator pro Signal',
          'CSV-Export von Performance & Historie',
        ],
        buttonText: 'Auf Pro upgraden',
        isPopular: true,
        badge: 'Am beliebtesten',
      },
      {
        id: 'elite',
        name: 'Elite',
        price: '99€/Monat',
        description: 'Für Power-User, die Allokationen optimieren',
        features: [
          'Unbegrenzte Händler & gespeicherte Screener',
          'Portfolio-Level-Analytik über alle gefolgten Händler',
          'Intelligente Warnungen (Drawdown-Schwellen, Volatilitätsspitzen, Inaktivität)',
          'Benutzerdefinierte Tags & Notizen, erweiterte Filterung',
          'API & Webhooks für Integrationen',
          'Früher Zugang zu neuen Funktionen + Concierge-Support',
        ],
        buttonText: 'Elite werden',
        isPopular: false,
      },
    ];
  }

  private getMockPlansFA(): PricingPlan[] {
    return [
      {
        id: 'starter',
        name: 'استارتر',
        price: '۱۹ دلار/ماه',
        description: 'برای تازه‌واردانی که معامله‌گران را اعتبارسنجی می‌کنند',
        features: [
          'تا ۳ معامله‌گر را دنبال کنید',
          'نمای ۱ به ۱ سود/زیان کپیرو در هر سیگنال',
          'نشان‌های عملکرد تأیید شده و رتبه‌بندی',
          'خلاصه روزانه ایمیل از سیگنال‌های جدید',
          'فیلترهای پایه (کلاس دارایی، بازه زمانی)',
          'دسترسی به جدول امتیازات جامعه',
        ],
        buttonText: 'شروع با استارتر',
        isPopular: false,
      },
      {
        id: 'pro',
        name: 'حرفه‌ای',
        price: '۴۹ دلار/ماه',
        description: 'برای دنبال‌کنندگان فعال که تحلیل‌های عمیق‌تر می‌خواهند',
        features: [
          'تا ۱۵ معامله‌گر را دنبال کنید + لیست‌های تماشای متعدد',
          'هشدارهای لحظه‌ای (ایمیل و درون‌برنامه) در سیگنال‌های جدید',
          'مقایسه بین معامله‌گران برای شناسایی برندگان ثابت',
          'شبیه‌ساز سود/زیان کاغذی چه‌اگر برای هر سیگنال',
          'صادرات CSV از عملکرد و تاریخچه',
        ],
        buttonText: 'ارتقا به حرفه‌ای',
        isPopular: true,
        badge: 'محبوب‌ترین',
      },
      {
        id: 'elite',
        name: 'نخبه',
        price: '۹۹ دلار/ماه',
        description: 'برای کاربران قدرتمند که تخصیص‌ها را بهینه می‌کنند',
        features: [
          'معامله‌گران نامحدود و غربالگرهای ذخیره شده',
          'تحلیل‌های سطح پرتفوی در تمام معامله‌گران دنبال شده',
          'هشدارهای هوشمند (آستانه‌های افت، جهش‌های نوسان، عدم فعالیت)',
          'برچسب‌ها و یادداشت‌های سفارشی، فیلترینگ پیشرفته',
          'API و وب‌هوک برای یکپارچه‌سازی‌ها',
          'دسترسی زودهنگام به ویژگی‌های جدید + پشتیبانی اختصاصی',
        ],
        buttonText: 'نخبه شوید',
        isPopular: false,
      },
    ];
  }
}

export const pricingService = new PricingService();
