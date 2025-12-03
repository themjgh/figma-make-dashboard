# Theme System Documentation

## Overview
This project uses a comprehensive dark mode system with a centralized color configuration that supports both light and dark themes. The system is built with TypeScript, React Context, and CSS custom properties (variables).

## Architecture

### 1. Color Configuration (`/config/theme.config.ts`)
Centralized color system organized by semantic meaning:
- **Background colors**: Primary, secondary, tertiary, elevated, overlay
- **Surface colors**: Default, hover, active, disabled
- **Text colors**: Primary, secondary, tertiary, disabled, inverse, link
- **Border colors**: Default, hover, focus, divider
- **Primary brand colors**: Default, hover, pressed, disabled
- **Status colors**: Success, warning, error, info
- **Navigation colors**: Default, hover, active

### 2. Theme Context (`/contexts/ThemeContext.tsx`)
Manages theme state and applies colors via CSS custom properties:
- Provides `theme`, `toggleTheme`, and `setTheme` functions
- Saves preference to localStorage
- Respects system preference on first load
- Applies CSS variables to document root
- Adds theme class to body for additional styling

### 3. Global Styles (`/styles/globals.css`)
Defines CSS custom properties for both light and dark modes:
- Uses `--` prefix for all theme variables
- Example: `--bg-primary`, `--text-primary`, `--primary-default`
- Automatically switches based on `.dark` class on root element

### 4. Theme Toggle Component (`/components/ThemeToggle.tsx`)
User-facing control for switching themes:
- Shows moon icon for light mode, sun icon for dark mode
- Accessible with proper ARIA labels
- Styled with theme-aware colors

## Usage

### Basic Setup

1. **Wrap your app with ThemeProvider:**
```tsx
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      {/* Your app content */}
    </ThemeProvider>
  );
}
```

2. **Use theme-aware colors in components:**
```tsx
// Using CSS variables directly
<div className="bg-[var(--bg-primary)] text-[var(--text-primary)]">
  Content
</div>

// For primary buttons
<button className="bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] text-[var(--text-inverse)]">
  Click me
</button>
```

3. **Access theme in code:**
```tsx
import { useTheme } from '../contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

## CSS Variable Reference

### Background Colors
- `--bg-primary`: Main page background
- `--bg-secondary`: Content areas, cards
- `--bg-tertiary`: Subtle backgrounds
- `--bg-elevated`: Elevated surfaces (modals, dropdowns)
- `--bg-overlay`: Semi-transparent overlay

### Text Colors
- `--text-primary`: Main text content
- `--text-secondary`: Supporting text
- `--text-tertiary`: Subtle text, placeholders
- `--text-disabled`: Disabled state text
- `--text-inverse`: Text on dark backgrounds
- `--text-link`: Links and interactive text

### Surface Colors
- `--surface-default`: Default surface
- `--surface-hover`: Hover state
- `--surface-active`: Active/pressed state
- `--surface-disabled`: Disabled surface

### Border Colors
- `--border-default`: Default borders
- `--border-hover`: Hover state borders
- `--border-focus`: Focus state borders
- `--border-divider`: Dividers and separators

### Primary Brand Colors
- `--primary-default`: Primary brand color
- `--primary-hover`: Hover state
- `--primary-pressed`: Active/pressed state
- `--primary-disabled`: Disabled state

### Status Colors
- `--status-success`: Success states
- `--status-warning`: Warning states
- `--status-error`: Error states
- `--status-info`: Info states

### Navigation Colors
- `--nav-default`: Default nav background
- `--nav-hover`: Nav item hover
- `--nav-active`: Active nav item

## Color Values

### Light Theme
```typescript
{
  background: {
    primary: '#FAFAFA',
    secondary: '#FFFFFF',
    tertiary: '#F0F0F0',
  },
  text: {
    primary: '#1A1A1A',
    secondary: '#585858',
    tertiary: '#8A8A8A',
  },
  primary: {
    default: '#366BEA',
    hover: '#2856D6',
    pressed: '#1E42A4',
  },
  // ... more colors
}
```

### Dark Theme
```typescript
{
  background: {
    primary: '#0A0A0A',
    secondary: '#141414',
    tertiary: '#1E1E1E',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B0B0B0',
    tertiary: '#8A8A8A',
  },
  primary: {
    default: '#5B8FF9',
    hover: '#4A7FE8',
    pressed: '#366BEA',
  },
  // ... more colors
}
```

## Best Practices

1. **Always use CSS variables** instead of hardcoded colors for theme support
2. **Use semantic naming** - use `--text-primary` instead of color values
3. **Add transitions** - include `transition-colors duration-200` for smooth theme changes
4. **Test both themes** - ensure your UI works in both light and dark modes
5. **Respect system preferences** - the theme system automatically detects system preference on first load

## Adding New Colors

To add a new color to the theme system:

1. **Update the ColorSystem interface** in `/config/theme.config.ts`:
```typescript
export interface ColorSystem {
  // ... existing colors
  myNewColor: {
    default: string;
    hover: string;
  };
}
```

2. **Add values for both themes**:
```typescript
export const lightTheme: ColorSystem = {
  // ... existing colors
  myNewColor: {
    default: '#HEXCODE',
    hover: '#HEXCODE',
  },
};

export const darkTheme: ColorSystem = {
  // ... existing colors
  myNewColor: {
    default: '#HEXCODE',
    hover: '#HEXCODE',
  },
};
```

3. **Register CSS variables** in `/contexts/ThemeContext.tsx`:
```typescript
root.style.setProperty('--my-new-color-default', colors.myNewColor.default);
root.style.setProperty('--my-new-color-hover', colors.myNewColor.hover);
```

4. **Add to globals.css** for better IDE support:
```css
:root {
  --my-new-color-default: #HEXCODE;
  --my-new-color-hover: #HEXCODE;
}

.dark {
  --my-new-color-default: #HEXCODE;
  --my-new-color-hover: #HEXCODE;
}
```

5. **Use in components**:
```tsx
<div className="bg-[var(--my-new-color-default)] hover:bg-[var(--my-new-color-hover)]">
  Content
</div>
```

## Troubleshooting

**Theme not switching:**
- Ensure ThemeProvider wraps your entire app
- Check browser console for errors
- Verify CSS variables are defined in globals.css

**Colors look wrong:**
- Clear localStorage and refresh
- Check that all colors are defined for both themes
- Verify CSS variable names match between config and usage

**System preference not working:**
- Ensure no saved preference in localStorage
- Check browser compatibility for `prefers-color-scheme`
