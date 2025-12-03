import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { autoTradeService } from '../services/autoTrade.service';
import { UpdateAutoTradeSettingsRequest } from '../types/api';
import { useLanguage } from '../contexts/LanguageContext';

export function useAutoTradeSettings(accountId: string) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['autoTradeSettings', accountId, language],
    queryFn: () => autoTradeService.getSettings(accountId),
    enabled: !!accountId,
  });
}

export function useUpdateAutoTradeSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (request: UpdateAutoTradeSettingsRequest) =>
      autoTradeService.updateSettings(request),
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['autoTradeSettings'] });
    },
  });
}
