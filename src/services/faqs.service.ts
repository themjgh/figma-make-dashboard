import { apiService } from './api.service';
import { API_CONFIG } from '../config/api.config';
import type { GetFAQsRequest, GetFAQsResponse, FAQ } from '../types/api';

class FAQsService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getFAQs(params?: GetFAQsRequest): Promise<GetFAQsResponse> {
    // In production: const response = await apiService.get<GetFAQsResponse>(API_CONFIG.endpoints.faqs.list, params);
    // return response.data;
    
    // Mock data for demo
    return this.getMockFAQs(params);
  }

  private async getMockFAQs(params?: GetFAQsRequest): Promise<GetFAQsResponse> {
    const locale = this.getLocale();
    let mockFAQs: FAQ[];
    
    if (locale === 'de') {
      mockFAQs = this.getMockFAQsDE();
    } else if (locale === 'fa') {
      mockFAQs = this.getMockFAQsFA();
    } else {
      mockFAQs = this.getMockFAQsEN();
    }

    const filteredFAQs = params?.category
      ? mockFAQs.filter(faq => faq.category === params.category)
      : mockFAQs;

    return {
      faqs: filteredFAQs,
    };
  }

  private getMockFAQsEN(): FAQ[] {
    return [
      {
        id: '1',
        question: 'What is a copy trader?',
        answer: 'A copy trader is someone who automatically replicates the trades of experienced traders. When you copy a trader on Capirow, their trades are executed in your account proportionally.',
        category: 'general',
      },
      {
        id: '2',
        question: 'How does the Capirow app work?',
        answer: 'Capirow connects your account to top traders. When they make a trade, the same trade is executed in your account based on your settings and available capital.',
        category: 'general',
      },
      {
        id: '3',
        question: 'How is this different from social trading?',
        answer: 'Social trading allows you to see what others are trading, while copy trading automatically replicates their trades in real-time without manual intervention.',
        category: 'general',
      },
      {
        id: '4',
        question: 'How do I get my payout money?',
        answer: 'Payouts are automatically deposited to your connected wallet or bank account based on your withdrawal settings.',
        category: 'account',
      },
      {
        id: '5',
        question: 'Do you charge performance-based fees?',
        answer: 'Yes, we charge a small performance fee only when you make profits. There are no hidden fees or charges.',
        category: 'general',
      },
      {
        id: '6',
        question: 'Do traders with API?',
        answer: 'Yes, traders can connect their accounts via API for seamless and secure trade execution.',
        category: 'tech',
      },
    ];
  }

  private getMockFAQsDE(): FAQ[] {
    return [
      {
        id: '1',
        question: 'Was ist ein Copy-Trader?',
        answer: 'Ein Copy-Trader ist jemand, der automatisch die Trades erfahrener Händler repliziert. Wenn Sie einen Händler bei Capirow kopieren, werden dessen Trades proportional in Ihrem Konto ausgeführt.',
        category: 'general',
      },
      {
        id: '2',
        question: 'Wie funktioniert die Capirow-App?',
        answer: 'Capirow verbindet Ihr Konto mit Top-Händlern. Wenn diese einen Trade durchführen, wird derselbe Trade in Ihrem Konto basierend auf Ihren Einstellungen und verfügbarem Kapital ausgeführt.',
        category: 'general',
      },
      {
        id: '3',
        question: 'Wie unterscheidet sich dies vom Social Trading?',
        answer: 'Social Trading ermöglicht es Ihnen zu sehen, was andere handeln, während Copy-Trading ihre Trades automatisch in Echtzeit repliziert, ohne manuelle Eingriffe.',
        category: 'general',
      },
      {
        id: '4',
        question: 'Wie erhalte ich meine Auszahlung?',
        answer: 'Auszahlungen werden automatisch auf Ihr verbundenes Wallet oder Bankkonto basierend auf Ihren Auszahlungseinstellungen eingezahlt.',
        category: 'account',
      },
      {
        id: '5',
        question: 'Berechnen Sie leistungsbasierte Gebühren?',
        answer: 'Ja, wir berechnen eine kleine Leistungsgebühr nur, wenn Sie Gewinne erzielen. Es gibt keine versteckten Gebühren oder Kosten.',
        category: 'general',
      },
      {
        id: '6',
        question: 'Arbeiten Händler mit API?',
        answer: 'Ja, Händler können ihre Konten über API für nahtlose und sichere Handelsausführung verbinden.',
        category: 'tech',
      },
    ];
  }

  private getMockFAQsFA(): FAQ[] {
    return [
      {
        id: '1',
        question: 'معامله‌گر کپی چیست؟',
        answer: 'معامله‌گر کپی کسی است که به طور خودکار معاملات معامله‌گران با تجربه را تکرار می‌کند. وقتی شما یک معامله‌گر را در کپیرو کپی می‌کنید، معاملات آنها به صورت متناسب در حساب شما اجرا می‌شود.',
        category: 'general',
      },
      {
        id: '2',
        question: 'برنامه کپیرو چگونه کار می‌کند؟',
        answer: 'کپیرو حساب شما را به معامله‌گران برتر متصل می‌کند. وقتی آنها یک معامله انجام می‌دهند، همان معامله بر اساس تنظیمات و سرمایه موجود شما در حساب شما اجرا می‌شود.',
        category: 'general',
      },
      {
        id: '3',
        question: 'این چه تفاوتی با معاملات اجتماعی دارد؟',
        answer: 'معاملات اجتماعی به شما اجازه می‌دهد ببینید دیگران چه چیزی معامله می‌کنند، در حالی که معاملات کپی به طور خودکار معاملات آنها را در زمان واقعی بدون دخالت دستی تکرار می‌کند.',
        category: 'general',
      },
      {
        id: '4',
        question: 'چگونه پول پرداختی خود را دریافت کنم؟',
        answer: 'پرداخت‌ها به طور خودکار به کیف پول یا حساب بانکی متصل شما بر اساس تنظیمات برداشت واریز می‌شود.',
        category: 'account',
      },
      {
        id: '5',
        question: 'آیا کارمزد مبتنی بر عملکرد دریافت می‌کنید؟',
        answer: 'بله، ما فقط زمانی که شما سود کسب می‌کنید کارمزد عملکرد کوچکی دریافت می‌کنیم. هیچ هزینه پنهانی وجود ندارد.',
        category: 'general',
      },
      {
        id: '6',
        question: 'آیا معامله‌گران با API کار می‌کنند؟',
        answer: 'بله، معامله‌گران می‌توانند حساب‌های خود را از طریق API برای اجرای یکپارچه و ایمن معاملات متصل کنند.',
        category: 'tech',
      },
    ];
  }
}

export const faqsService = new FAQsService();
