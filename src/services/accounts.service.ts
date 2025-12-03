import type { 
  GetAccountsResponse, 
  TradingAccount,
  GetOpenOrdersResponse,
  GetTradeHistoryResponse,
  CancelOrderRequest,
  CancelOrderResponse 
} from '../types/api';

class AccountsService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getAccounts(): Promise<GetAccountsResponse> {
    // Mock data for now
    return this.getMockAccounts();
  }

  async getOpenOrders(accountId?: string): Promise<GetOpenOrdersResponse> {
    return this.getMockOpenOrders();
  }

  async getTradeHistory(accountId?: string): Promise<GetTradeHistoryResponse> {
    return this.getMockTradeHistory();
  }

  async cancelOrder(request: CancelOrderRequest): Promise<CancelOrderResponse> {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Order cancelled successfully',
        });
      }, 500);
    });
  }

  private getMockAccounts(): GetAccountsResponse {
    const accounts: TradingAccount[] = [
      {
        id: '1',
        name: 'Binance Main',
        exchange: 'Binance',
        type: 'spot',
        balance: 15250.50,
        currency: 'USDT',
        connectedAt: '2024-01-15T10:30:00Z',
        status: 'active',
        autoTradeEnabled: true,
      },
      {
        id: '2',
        name: 'Bybit Futures',
        exchange: 'Bybit',
        type: 'futures',
        balance: 8420.75,
        currency: 'USDT',
        connectedAt: '2024-02-20T14:15:00Z',
        status: 'active',
        autoTradeEnabled: false,
      },
      {
        id: '3',
        name: 'Kraken Pro',
        exchange: 'Kraken',
        type: 'margin',
        balance: 5680.25,
        currency: 'USD',
        connectedAt: '2024-03-10T09:00:00Z',
        status: 'inactive',
        autoTradeEnabled: false,
      },
    ];

    return { accounts };
  }

  private getMockOpenOrders(): GetOpenOrdersResponse {
    return {
      orders: [
        {
          id: 'ord_1',
          accountId: '1',
          symbol: 'BTC/USDT',
          side: 'buy',
          type: 'limit',
          amount: 0.5,
          price: 42000,
          status: 'pending',
          createdAt: '2024-11-28T10:30:00Z',
        },
        {
          id: 'ord_2',
          accountId: '1',
          symbol: 'ETH/USDT',
          side: 'sell',
          type: 'limit',
          amount: 2.5,
          price: 2300,
          status: 'partial',
          createdAt: '2024-11-28T09:15:00Z',
        },
      ],
      total: 2,
    };
  }

  private getMockTradeHistory(): GetTradeHistoryResponse {
    return {
      trades: [
        {
          id: 'trade_1',
          accountId: '1',
          symbol: 'BTC/USDT',
          side: 'buy',
          amount: 0.25,
          price: 41500,
          pnl: 125.50,
          traderId: 'trader_1',
          traderName: 'CryptoMaster',
          executedAt: '2024-11-27T14:30:00Z',
        },
        {
          id: 'trade_2',
          accountId: '1',
          symbol: 'ETH/USDT',
          side: 'sell',
          amount: 1.5,
          price: 2280,
          pnl: -45.25,
          traderId: 'trader_2',
          traderName: 'TradePro',
          executedAt: '2024-11-26T11:20:00Z',
        },
        {
          id: 'trade_3',
          accountId: '2',
          symbol: 'SOL/USDT',
          side: 'buy',
          amount: 50,
          price: 98.5,
          pnl: 245.75,
          traderId: 'trader_1',
          traderName: 'CryptoMaster',
          executedAt: '2024-11-25T16:45:00Z',
        },
      ],
      total: 3,
    };
  }
}

export const accountsService = new AccountsService();
