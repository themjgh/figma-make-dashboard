import { useQuery } from '@tanstack/react-query';
import { accountsService } from '../services/accounts.service';
import { useLanguage } from '../contexts/LanguageContext';

export function useAccounts() {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['accounts', language],
    queryFn: () => accountsService.getAccounts(),
  });
}

export function useOpenOrders(accountId?: string) {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['openOrders', accountId, language],
    queryFn: () => accountsService.getOpenOrders(accountId),
  });
}

export function useTradeHistory(accountId?: string) {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['tradeHistory', accountId, language],
    queryFn: () => accountsService.getTradeHistory(accountId),
  });
}
