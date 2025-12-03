import { useQuery } from '@tanstack/react-query';
import { signalsService } from '../services/signals.service';
import { useLanguage } from '../contexts/LanguageContext';

export function useSignalDetail(signalId: string) {
  const { language } = useLanguage();

  return useQuery({
    queryKey: ['signalDetail', signalId, language],
    queryFn: () => signalsService.getSignalDetail(signalId),
    enabled: !!signalId,
  });
}
