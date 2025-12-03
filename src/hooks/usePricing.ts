import { useQuery } from '@tanstack/react-query';
import { pricingService } from '../services/pricing.service';
import { useLanguage } from '../contexts/LanguageContext';

export function usePricing() {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['pricing', language],
    queryFn: () => pricingService.getPricingPlans(),
  });
}
