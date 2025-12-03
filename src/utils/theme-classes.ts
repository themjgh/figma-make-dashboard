/**
 * Theme-aware CSS class utilities
 * Common class combinations for theme support
 */

export const themeClasses = {
  // Text colors
  textPrimary: 'text-[var(--text-primary)]',
  textSecondary: 'text-[var(--text-secondary)]',
  textTertiary: 'text-[var(--text-tertiary)]',
  textInverse: 'text-[var(--text-inverse)]',
  textLink: 'text-[var(--text-link)]',
  
  // Background colors
  bgPrimary: 'bg-[var(--bg-primary)]',
  bgSecondary: 'bg-[var(--bg-secondary)]',
  bgTertiary: 'bg-[var(--bg-tertiary)]',
  
  // Surface colors
  surfaceDefault: 'bg-[var(--surface-default)]',
  surfaceHover: 'hover:bg-[var(--surface-hover)]',
  surfaceActive: 'active:bg-[var(--surface-active)]',
  
  // Border colors
  borderDefault: 'border-[var(--border-default)]',
  borderDivider: 'border-[var(--border-divider)]',
  borderFocus: 'focus:border-[var(--border-focus)]',
  
  // Primary button
  primaryButton: 'bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] active:bg-[var(--primary-pressed)]',
  
  // Transitions
  transition: 'transition-colors duration-200',
};

export const getThemeClass = (...classes: string[]): string => {
  return classes.join(' ');
};
