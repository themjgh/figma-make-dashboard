import { apiClient } from './api.service';
import {
  GetAutoTradeSettingsResponse,
  UpdateAutoTradeSettingsRequest,
  UpdateAutoTradeSettingsResponse,
  AutoTradeSettings,
  Market,
  SignalType,
} from '../types/api';

class AutoTradeService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  async getSettings(accountId: string): Promise<AutoTradeSettings | null> {
    try {
      // In production, this would be a real API call
      // const response = await apiClient.get<GetAutoTradeSettingsResponse>(`/auto-trade/settings/${accountId}`);
      // return response.data.settings;

      return this.getMockSettings(accountId);
    } catch (error) {
      console.error('Error fetching auto-trade settings:', error);
      throw error;
    }
  }

  async updateSettings(
    request: UpdateAutoTradeSettingsRequest
  ): Promise<UpdateAutoTradeSettingsResponse> {
    try {
      // In production, this would be a real API call
      // const response = await apiClient.put<UpdateAutoTradeSettingsResponse>('/auto-trade/settings', request);
      // return response.data;

      return this.getMockUpdateResponse(request);
    } catch (error) {
      console.error('Error updating auto-trade settings:', error);
      throw error;
    }
  }

  private getMockSettings(accountId: string): AutoTradeSettings | null {
    // Return mock settings
    return {
      id: 'auto-trade-1',
      userId: 'user-1',
      accountId: accountId,
      enabled: true,
      positionSizeType: 'percentage',
      percentageOfBalance: 5,
      maxOpenTrades: 5,
      maxDailyTrades: 10,
      maxDrawdownPercent: 15,
      stopLossMultiplier: 1.0,
      takeProfitMultiplier: 1.0,
      minRiskReward: 1.5,
      minConfidence: 70,
      allowedMarkets: ['crypto', 'forex'],
      excludedMarkets: [],
      allowedSignalTypes: ['BUY_LONG', 'SELL_SHORT'],
      maxSlippagePercent: 1.0,
      followSpecificTraders: true,
      minTraderWinRate: 65,
      minTraderFollowers: 100,
      useTrailingStop: false,
      partialTakeProfits: true,
      reinvestProfits: false,
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-20T14:30:00Z',
    };
  }

  private getMockUpdateResponse(
    request: UpdateAutoTradeSettingsRequest
  ): UpdateAutoTradeSettingsResponse {
    const locale = this.getLocale();
    
    let message = 'Auto-trade settings updated successfully';
    if (locale === 'de') {
      message = 'Auto-Trade-Einstellungen erfolgreich aktualisiert';
    } else if (locale === 'fa') {
      message = 'تنظیمات معاملات خودکار با موفقیت به‌روزرسانی شد';
    }

    return {
      success: true,
      settings: {
        id: 'auto-trade-1',
        userId: 'user-1',
        accountId: request.accountId,
        enabled: request.enabled,
        positionSizeType: request.positionSizeType,
        fixedAmount: request.fixedAmount,
        percentageOfBalance: request.percentageOfBalance,
        riskPercentage: request.riskPercentage,
        maxOpenTrades: request.maxOpenTrades,
        maxDailyTrades: request.maxDailyTrades,
        maxDrawdownPercent: request.maxDrawdownPercent,
        stopLossMultiplier: request.stopLossMultiplier,
        takeProfitMultiplier: request.takeProfitMultiplier,
        minRiskReward: request.minRiskReward,
        minConfidence: request.minConfidence,
        allowedMarkets: request.allowedMarkets,
        excludedMarkets: request.excludedMarkets,
        allowedSignalTypes: request.allowedSignalTypes,
        maxSlippagePercent: request.maxSlippagePercent,
        followSpecificTraders: request.followSpecificTraders,
        minTraderWinRate: request.minTraderWinRate,
        minTraderFollowers: request.minTraderFollowers,
        useTrailingStop: request.useTrailingStop,
        trailingStopPercent: request.trailingStopPercent,
        partialTakeProfits: request.partialTakeProfits,
        reinvestProfits: request.reinvestProfits,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      message,
    };
  }
}

export const autoTradeService = new AutoTradeService();
