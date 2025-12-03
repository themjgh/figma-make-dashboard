import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ThemeMode, themes } from '../config/theme.config';

interface ThemeContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('theme') as ThemeMode | null;
    
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    return savedTheme || (prefersDark ? 'dark' : 'light');
  });

  useEffect(() => {
    // Apply theme to document root
    const root = document.documentElement;
    const colors = themes[theme];

    // Set CSS custom properties
    root.style.setProperty('--bg-primary', colors.background.primary);
    root.style.setProperty('--bg-secondary', colors.background.secondary);
    root.style.setProperty('--bg-tertiary', colors.background.tertiary);
    root.style.setProperty('--bg-elevated', colors.background.elevated);
    root.style.setProperty('--bg-overlay', colors.background.overlay);

    root.style.setProperty('--surface-default', colors.surface.default);
    root.style.setProperty('--surface-hover', colors.surface.hover);
    root.style.setProperty('--surface-active', colors.surface.active);
    root.style.setProperty('--surface-disabled', colors.surface.disabled);

    root.style.setProperty('--text-primary', colors.text.primary);
    root.style.setProperty('--text-secondary', colors.text.secondary);
    root.style.setProperty('--text-tertiary', colors.text.tertiary);
    root.style.setProperty('--text-disabled', colors.text.disabled);
    root.style.setProperty('--text-inverse', colors.text.inverse);
    root.style.setProperty('--text-link', colors.text.link);

    root.style.setProperty('--border-default', colors.border.default);
    root.style.setProperty('--border-hover', colors.border.hover);
    root.style.setProperty('--border-focus', colors.border.focus);
    root.style.setProperty('--border-divider', colors.border.divider);

    root.style.setProperty('--primary-default', colors.primary.default);
    root.style.setProperty('--primary-hover', colors.primary.hover);
    root.style.setProperty('--primary-pressed', colors.primary.pressed);
    root.style.setProperty('--primary-disabled', colors.primary.disabled);

    root.style.setProperty('--status-success', colors.status.success);
    root.style.setProperty('--status-warning', colors.status.warning);
    root.style.setProperty('--status-error', colors.status.error);
    root.style.setProperty('--status-info', colors.status.info);

    root.style.setProperty('--nav-default', colors.nav.default);
    root.style.setProperty('--nav-hover', colors.nav.hover);
    root.style.setProperty('--nav-active', colors.nav.active);

    // Add theme class to body
    root.classList.remove('light', 'dark');
    root.classList.add(theme);

    // Save to localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
