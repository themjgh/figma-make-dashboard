import { useQuery } from '@tanstack/react-query';
import { signalsService } from '../services/signals.service';
import { useLanguage } from '../contexts/LanguageContext';
import type { GetSignalsRequest } from '../types/api';

export function useSignals(params?: GetSignalsRequest) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['signals', params, language],
    queryFn: () => signalsService.getSignals(params),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}
