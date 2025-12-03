import { en } from '../translations/en';
import { de } from '../translations/de';
import { fa } from '../translations/fa';
import { useLanguage } from '../contexts/LanguageContext';

const translations = {
  en,
  de,
  fa,
};

export function useTranslation() {
  const { language, isRTL } = useLanguage();
  const t = translations[language];

  return { t, language, isRTL };
}
