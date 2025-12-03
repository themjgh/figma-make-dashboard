import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tradersService } from '../services/traders.service';
import { QUERY_KEYS, STALE_TIME } from '../config/api.config';
import { useLanguage } from '../contexts/LanguageContext';
import type { GetTradersRequest, CopyTraderRequest } from '../types/api';

export function useTraders(params?: GetTradersRequest) {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: [...QUERY_KEYS.traders.list(params), language],
    queryFn: () => tradersService.getTraders(params),
    staleTime: STALE_TIME.traders,
  });
}

export function useTrader(id: string) {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: [...QUERY_KEYS.traders.detail(id), language],
    queryFn: () => tradersService.getTraderById(id),
    staleTime: STALE_TIME.traders,
    enabled: !!id,
  });
}

export function useCopyTrader() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: CopyTraderRequest) => tradersService.copyTrader(request),
    onSuccess: () => {
      // Invalidate traders queries to refetch updated data
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.traders.all });
    },
  });
}
