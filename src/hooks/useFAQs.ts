import { useQuery } from '@tanstack/react-query';
import { faqsService } from '../services/faqs.service';
import { QUERY_KEYS, STALE_TIME } from '../config/api.config';
import { useLanguage } from '../contexts/LanguageContext';
import type { GetFAQsRequest } from '../types/api';

export function useFAQs(params?: GetFAQsRequest) {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: [...QUERY_KEYS.faqs.list(params?.category), language],
    queryFn: () => faqsService.getFAQs(params),
    staleTime: STALE_TIME.faqs,
  });
}
