/**
 * Theme Configuration
 * Centralized color system for light and dark modes
 * Based on semantic color tokens
 */

export type ThemeMode = 'light' | 'dark';

export interface ColorSystem {
  // Background colors
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
    elevated: string;
    overlay: string;
  };
  // Surface colors
  surface: {
    default: string;
    hover: string;
    active: string;
    disabled: string;
  };
  // Text colors
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    disabled: string;
    inverse: string;
    link: string;
  };
  // Border colors
  border: {
    default: string;
    hover: string;
    focus: string;
    divider: string;
  };
  // Primary brand colors
  primary: {
    default: string;
    hover: string;
    pressed: string;
    disabled: string;
  };
  // Status colors
  status: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  // Navigation
  nav: {
    default: string;
    hover: string;
    active: string;
  };
}

export const lightTheme: ColorSystem = {
  background: {
    primary: '#FAFAFA',
    secondary: '#FFFFFF',
    tertiary: '#F0F0F0',
    elevated: '#FFFFFF',
    overlay: 'rgba(0, 0, 0, 0.5)',
  },
  surface: {
    default: '#FFFFFF',
    hover: '#F5F5F5',
    active: '#EEEEEE',
    disabled: '#F0F0F0',
  },
  text: {
    primary: '#1A1A1A',
    secondary: '#585858',
    tertiary: '#8A8A8A',
    disabled: '#BFBFBF',
    inverse: '#FFFFFF',
    link: '#366BEA',
  },
  border: {
    default: '#E5E5E5',
    hover: '#CCCCCC',
    focus: '#366BEA',
    divider: '#F0F0F0',
  },
  primary: {
    default: '#366BEA',
    hover: '#2856D6',
    pressed: '#1E42A4',
    disabled: '#A3B9F5',
  },
  status: {
    success: '#6DA544',
    warning: '#F5A623',
    error: '#E63946',
    info: '#366BEA',
  },
  nav: {
    default: '#FFFFFF',
    hover: '#F5F5F5',
    active: '#366BEA',
  },
};

export const darkTheme: ColorSystem = {
  background: {
    primary: '#0A0A0A',
    secondary: '#141414',
    tertiary: '#1E1E1E',
    elevated: '#1E1E1E',
    overlay: 'rgba(0, 0, 0, 0.7)',
  },
  surface: {
    default: '#1A1A1A',
    hover: '#252525',
    active: '#2F2F2F',
    disabled: '#1E1E1E',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B0B0B0',
    tertiary: '#8A8A8A',
    disabled: '#5A5A5A',
    inverse: '#1A1A1A',
    link: '#5B8FF9',
  },
  border: {
    default: '#2F2F2F',
    hover: '#404040',
    focus: '#5B8FF9',
    divider: '#252525',
  },
  primary: {
    default: '#5B8FF9',
    hover: '#4A7FE8',
    pressed: '#366BEA',
    disabled: '#2D4B7A',
  },
  status: {
    success: '#7BC04A',
    warning: '#FFB84D',
    error: '#FF6B7A',
    info: '#5B8FF9',
  },
  nav: {
    default: '#1A1A1A',
    hover: '#252525',
    active: '#5B8FF9',
  },
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
};
