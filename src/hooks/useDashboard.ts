import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboard.service';
import { useLanguage } from '../contexts/LanguageContext';

export function useDashboard() {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['dashboard', language],
    queryFn: () => dashboardService.getDashboardData(),
  });
}
