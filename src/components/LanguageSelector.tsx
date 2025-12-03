import { useState, useRef, useEffect } from 'react';
import { Languages, Check } from 'lucide-react';
import { useLanguage, Language } from '../contexts/LanguageContext';

export function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages: { code: Language; label: string; nativeLabel: string }[] = [
    { code: 'en', label: 'English', nativeLabel: 'English' },
    { code: 'de', label: 'German', nativeLabel: 'Deutsch' },
    { code: 'fa', label: 'Farsi', nativeLabel: 'فارسی' },
  ];

  const currentLanguage = languages.find(lang => lang.code === language);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-all duration-200 border border-[var(--border-default)]"
        aria-label="Select language"
      >
        <Languages className="w-4 h-4" />
        <span className="font-medium">{currentLanguage?.nativeLabel}</span>
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-lg shadow-lg overflow-hidden z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className="w-full px-4 py-3 text-left hover:bg-[var(--bg-secondary)] transition-colors duration-200 flex items-center justify-between"
            >
              <div>
                <div className="text-[var(--text-primary)] font-medium">{lang.nativeLabel}</div>
                <div className="text-[var(--text-tertiary)] text-sm">{lang.label}</div>
              </div>
              {language === lang.code && (
                <Check className="w-4 h-4 text-[var(--primary-default)]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
