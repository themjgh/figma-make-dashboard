# Project Guidelines

## Table of Contents
1. [Architecture Principles](#architecture-principles)
2. [Translation System](#translation-system)
3. [API Layer](#api-layer)
4. [Component Guidelines](#component-guidelines)
5. [Data Fetching](#data-fetching)
6. [TypeScript](#typescript)
7. [Theme System](#theme-system)
8. [Styling](#styling)
9. [File Organization](#file-organization)

---

## Architecture Principles

### Separation of Concerns
- **Pure Components**: Components should only handle UI rendering and user interactions
- **No Business Logic**: All business logic, data transformations, and validations must be outside components
- **API Abstraction**: All API calls must go through the API service layer
- **Centralized Configuration**: All configuration (API, theme, etc.) must be in dedicated config files

### Code Quality
- Keep file sizes small and manageable
- Refactor code as you go to keep it clean
- Use helper functions and split components into separate files
- Follow DRY (Don't Repeat Yourself) principles

---

## Translation System

### Core Principle
**NO HARDCODED STRINGS** - All user-facing text must come from translation files

### Implementation
```typescript
// ✅ CORRECT
import { useTranslation } from '../hooks/useTranslation';

function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t.section.title}</h1>;
}

// ❌ INCORRECT
function MyComponent() {
  return <h1>Welcome to our site</h1>;
}
```

### File Structure
- **Translation files**: `/translations/[locale].ts`
- **Current locales**: English (`/translations/en.ts`), German (`/translations/de.ts`), Farsi (`/translations/fa.ts`)
- **Hook**: `useTranslation()` from `/hooks/useTranslation.ts`
- **Context**: `LanguageProvider` from `/contexts/LanguageContext.tsx`

### Multi-Language Support
The application supports multiple languages with automatic persistence and RTL support:

```typescript
// Language is automatically managed by LanguageContext
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { language, setLanguage, isRTL } = useLanguage();
  // language: 'en' | 'de' | 'fa'
  // isRTL: boolean (true for Farsi, false for English/German)
  // Change language: setLanguage('fa')
}
```

### Adding New Translations
1. Add the text to `/translations/en.ts` with proper nesting
2. Add German translation to `/translations/de.ts` (must match structure)
3. Add Farsi translation to `/translations/fa.ts` (must match structure)
4. Use TypeScript for type safety (all translations must match `TranslationKeys` type)
5. Access via `t.section.key` in components

### Language Switching
- Language preference is stored in localStorage
- HTML `lang` attribute is automatically updated for accessibility
- HTML `dir` attribute is automatically set to `rtl` for Farsi, `ltr` for English/German
- Use `LanguageSelector` component for user-facing language toggle (dropdown with EN, DE, FA options)

### RTL (Right-to-Left) Support
- Farsi language automatically enables RTL layout
- `isRTL` boolean available from `useTranslation()` hook
- HTML direction attribute set automatically
- Layout adjusts automatically for RTL languages

---

## API Layer

### Structure
```
/services/
  ├── api.service.ts       # Core API client with axios
  ├── [feature].service.ts # Feature-specific services
/config/
  └── api.config.ts        # API configuration
/types/
  └── api.ts               # TypeScript types
```

### Core Principles
1. **All API calls** must go through service layer
2. **No direct axios/fetch** in components
3. **All transformations** happen in service layer
4. **Type-safe** requests and responses

### Service Layer Example
```typescript
// services/traders.service.ts
import { apiClient } from './api.service';
import { ApiResponse, Trader } from '../types/api';

export const tradersService = {
  async getTopTraders(): Promise<Trader[]> {
    const response = await apiClient.get<ApiResponse<Trader[]>>('/traders/top');
    return response.data.data;
  },
};
```

### Configuration
All API configuration must be in `/config/api.config.ts`:
```typescript
export const apiConfig = {
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  retries: 3,
};
```

### Locale Headers
All API requests **automatically include** the `Accept-Language` header:

```typescript
// API Service automatically adds locale header
private getLocale(): string {
  const language = localStorage.getItem('language') || 'en';
  return language.toUpperCase(); // EN, DE
}

private getHeaders(customHeaders?: Record<string, string>): HeadersInit {
  const headers: Record<string, string> = {
    ...this.defaultHeaders,
    'Accept-Language': this.getLocale(), // Automatically added
    ...customHeaders,
  };
  // ...
}
```

**Key Points:**
- ✅ Locale header is added automatically to all requests
- ✅ Format: Uppercase (EN, DE, FA)
- ✅ Retrieved from localStorage language preference
- ✅ No manual header management needed

### Mock Data Localization
Mock data **must be returned in the request locale**:

```typescript
// services/faqs.service.ts
class FAQsService {
  private getLocale(): 'en' | 'de' | 'fa' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de' | 'fa';
  }

  private async getMockFAQs(params?: GetFAQsRequest): Promise<GetFAQsResponse> {
    const locale = this.getLocale();
    let mockFAQs: FAQ[];
    
    if (locale === 'de') {
      mockFAQs = this.getMockFAQsDE();
    } else if (locale === 'fa') {
      mockFAQs = this.getMockFAQsFA();
    } else {
      mockFAQs = this.getMockFAQsEN();
    }
    // ...
  }

  private getMockFAQsEN(): FAQ[] {
    return [
      {
        id: '1',
        question: 'What is a copy trader?',
        answer: 'A copy trader is someone who automatically...',
        category: 'general',
      },
    ];
  }

  private getMockFAQsDE(): FAQ[] {
    return [
      {
        id: '1',
        question: 'Was ist ein Copy-Trader?',
        answer: 'Ein Copy-Trader ist jemand, der automatisch...',
        category: 'general',
      },
    ];
  }
}
```

**Mock Data Requirements:**
- ✅ Create separate methods for each locale (e.g., `getMockFAQsEN()`, `getMockFAQsDE()`, `getMockFAQsFA()`)
- ✅ Return locale-specific content based on current language
- ✅ Keep data structure identical across locales
- ✅ Translate all user-facing strings in mock responses
- ✅ For RTL languages like Farsi, ensure text is properly translated and displayed right-to-left

---

## Component Guidelines

### Pure Components
Components should be **pure UI renderers**:

```typescript
// ✅ CORRECT - Pure component
function TraderCard({ trader }: { trader: Trader }) {
  const { t } = useTranslation();
  
  return (
    <div className="card">
      <h3>{trader.name}</h3>
      <p>{trader.performance}</p>
    </div>
  );
}

// ❌ INCORRECT - Business logic in component
function TraderCard() {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    fetch('/api/traders')
      .then(res => res.json())
      .then(data => setData(data));
  }, []);
  
  return <div>{/* ... */}</div>;
}
```

### Component Responsibilities
- ✅ Render UI based on props
- ✅ Handle user interactions (onClick, onChange)
- ✅ Call API hooks (useTraders, useFAQs)
- ✅ Use translation hook
- ❌ Make direct API calls
- ❌ Transform or validate data
- ❌ Contain business logic
- ❌ **Hardcode data arrays** (e.g., `const items = [{...}, {...}]`) - ALL data must come from API/hooks

---

## Data Fetching

### Use React Query
**Always use React Query** for data fetching - never manual fetches or useEffect

### Implementation
```typescript
// hooks/useTraders.ts
import { useQuery } from '@tanstack/react-query';
import { tradersService } from '../services/traders.service';
import { useLanguage } from '../contexts/LanguageContext';

export function useTraders() {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['traders', language], // Include language for locale-aware caching
    queryFn: tradersService.getTopTraders,
  });
}

// Component usage
function TradersSection() {
  const { data: traders, isLoading, error } = useTraders();
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;
  
  return <TradersList traders={traders} />;
}
```

### Locale-Aware Query Keys
**CRITICAL**: Always include `language` in queryKey for data that changes by locale:

```typescript
// ✅ CORRECT - Query key includes language
import { useLanguage } from '../contexts/LanguageContext';

export function usePricing() {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: ['pricing', language],
    queryFn: () => pricingService.getPricingPlans(),
  });
}

// ✅ CORRECT - With parameters
export function useTraders(params?: GetTradersRequest) {
  const { language } = useLanguage();
  
  return useQuery({
    queryKey: [...QUERY_KEYS.traders.list(params), language],
    queryFn: () => tradersService.getTraders(params),
  });
}

// ❌ INCORRECT - Missing language in queryKey
export function usePricing() {
  return useQuery({
    queryKey: ['pricing'], // Data won't refresh on language change!
    queryFn: () => pricingService.getPricingPlans(),
  });
}
```

**Why this matters:**
- React Query caches data by queryKey
- Without language in the key, changing locale won't refetch data
- Users will see stale content in the wrong language

### Benefits
- ✅ Automatic loading states
- ✅ Built-in caching
- ✅ Automatic refetching
- ✅ Error handling
- ✅ Retry logic
- ✅ Background sync

### Query Configuration
Set in `/App.tsx`:
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});
```

---

## TypeScript

### Strict Typing
All code must be **fully typed** - no `any` types

### Type Definitions
```typescript
// types/api.ts
export interface Trader {
  id: string;
  name: string;
  performance: number;
  avatar: string;
}

export interface ApiResponse<T> {
  data: T;
  status: string;
  message?: string;
}
```

### Request/Response Types
```typescript
// Service with types
export const tradersService = {
  async getTopTraders(): Promise<Trader[]> {
    const response = await apiClient.get<ApiResponse<Trader[]>>('/traders');
    return response.data.data;
  },
};
```

---

## Theme System

### Color Usage
**Always use CSS variables** - never hardcoded colors

```typescript
// ✅ CORRECT
<div className="bg-[var(--bg-primary)] text-[var(--text-primary)]">

// ❌ INCORRECT
<div className="bg-white text-black">
```

### Available Variables

#### Background Colors
- `--bg-primary` - Main page background
- `--bg-secondary` - Content areas, cards
- `--bg-tertiary` - Subtle backgrounds
- `--bg-elevated` - Modals, dropdowns
- `--bg-overlay` - Semi-transparent overlays

#### Text Colors
- `--text-primary` - Main content
- `--text-secondary` - Supporting text
- `--text-tertiary` - Subtle text
- `--text-disabled` - Disabled state
- `--text-inverse` - Text on dark backgrounds
- `--text-link` - Links

#### Interactive Colors
- `--primary-default` - Primary brand color
- `--primary-hover` - Hover state
- `--primary-pressed` - Active/pressed state
- `--primary-disabled` - Disabled state

#### Borders
- `--border-default` - Default borders
- `--border-hover` - Hover state
- `--border-focus` - Focus state
- `--border-divider` - Dividers

#### Status Colors
- `--status-success` - Success states
- `--status-warning` - Warning states
- `--status-error` - Error states
- `--status-info` - Info states

### Theme Context
```typescript
import { useTheme } from '../contexts/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, setTheme } = useTheme();
  // theme: 'light' | 'dark'
}
```

### Transitions
Always add smooth transitions when using theme colors:
```typescript
className="bg-[var(--bg-primary)] transition-colors duration-200"
```

### Dark Mode Compatibility - CRITICAL

**NEVER use hardcoded colors** - they break dark mode and create accessibility issues.

#### Common Violations to AVOID:
```typescript
// ❌ WRONG - Pure white/black breaks in dark mode
<div className="bg-white text-black">
<div className="bg-[#ffffff] text-[#000000]">
<p className="text-white">  // Only acceptable on branded backgrounds
<p className="text-black">  // NEVER use this

// ❌ WRONG - Hardcoded gray colors
<div className="bg-[#f0f0f0] text-[#626262]">
<div className="border-[#d0d0d0]">

// ✅ CORRECT - Use CSS variables
<div className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
<div className="bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">
<div className="border-[var(--border-default)]">
```

#### When Pure Colors Are Acceptable:
- `text-white` - **ONLY** on branded/colored backgrounds like `bg-[var(--primary-default)]`
- Brand colors like `#366bea` - Can be used for logos, brand elements (but prefer CSS variables)

#### Testing Checklist:
- [ ] Test component in both light AND dark modes
- [ ] No black text that becomes invisible in dark mode
- [ ] No pure white backgrounds that blind users in dark mode
- [ ] All text has sufficient contrast in both themes
- [ ] All borders are visible in both themes
- [ ] Always add `transition-colors duration-200` for smooth theme switching

---

## Styling

### Tailwind Guidelines
1. **Use Flexbox and Grid** for layouts - avoid absolute positioning unless necessary
2. **Responsive by default** - use responsive classes (sm:, md:, lg:, xl:)
3. **Max-width containers** - use `max-w-[1440px] mx-auto` for content
4. **Consistent spacing** - use Tailwind spacing scale

### Typography
**DO NOT use Tailwind typography classes** unless specifically requested:
- ❌ `text-2xl`, `text-lg`, `font-bold`
- ✅ Typography is defined in `/styles/globals.css`

Exception: Only use when user explicitly requests typography changes

### Component Structure
```typescript
// Proper layout structure
<section className="w-full py-12 lg:py-20 px-4 lg:px-8">
  <div className="max-w-[1440px] mx-auto">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Content */}
    </div>
  </div>
</section>
```

---

## File Organization

### Directory Structure
```
/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   └── figma/          # Figma-imported components (protected)
├── hooks/              # Custom React hooks
├── services/           # API service layer
├── config/             # Configuration files
├── types/              # TypeScript type definitions
├── translations/       # Translation files (en.ts, de.ts)
├── contexts/           # React contexts (ThemeContext, LanguageContext)
├── utils/              # Utility functions (glob, theme helpers)
├── styles/             # Global styles
├── docs/               # Documentation
└── guidelines/         # Project guidelines
```

### Naming Conventions
- **Components**: PascalCase - `TraderCard.tsx`, `LanguageSelector.tsx`
- **Hooks**: camelCase with 'use' prefix - `useTraders.ts`, `useLanguage.ts`
- **Services**: camelCase with 'service' suffix - `traders.service.ts`
- **Types**: PascalCase - `Trader`, `ApiResponse`, `Language`
- **Config**: camelCase with 'config' suffix - `api.config.ts`, `theme.config.ts`
- **Utils**: camelCase - `formatDate.ts`, `glob.ts`

### Import Order
```typescript
// 1. External libraries
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

// 2. Services
import { tradersService } from '../services/traders.service';

// 3. Types
import { Trader } from '../types/api';

// 4. Contexts
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

// 5. Hooks
import { useTranslation } from '../hooks/useTranslation';

// 6. Components
import { TraderCard } from './TraderCard';

// 7. Utils
import { matchGlob } from '../utils/glob';

// 8. Assets
import logo from '../assets/logo.svg';
```

---

## Protected Files

**Never modify these system files:**
- `/components/figma/ImageWithFallback.tsx`

---

## Best Practices Summary

### ✅ DO
- Use translation system for all text
- Use API service layer for all API calls
- Use React Query for data fetching
- Use TypeScript types everywhere
- Use CSS variables for ALL colors (bg, text, borders)
- Test in BOTH light and dark modes
- Keep components pure
- Use responsive layouts
- Add `transition-colors duration-200` for theme changes
- Follow separation of concerns
- Return locale-specific mock data
- Let API service handle locale headers automatically

### ❌ DON'T
- Hardcode strings in components
- **Hardcode data arrays in components** (e.g., `const plans = [{...}, {...}]`) - ALL data must come from API/hooks
- Make direct API calls from components
- Use fetch/axios directly in components
- Use `any` type
- Use hardcoded colors like `bg-white`, `text-black`, `bg-[#f0f0f0]`, `text-[#626262]`
- Use `text-black` or similar - it's invisible in dark mode
- Use pure `bg-white` backgrounds - they're blinding in dark mode
- Put business logic in components
- Use absolute positioning unnecessarily
- Override typography without request
- Modify protected files
- Return English-only mock data
- Manually add locale headers (it's automatic)
- Ship components without testing dark mode

---

## Quick Reference

### Adding a New Feature
1. Create types in `/types/api.ts`
2. Create service in `/services/[feature].service.ts`
   - Add `getLocale()` helper method
   - Create separate mock data methods for each locale (EN, DE, FA)
3. Create React Query hook in `/hooks/use[Feature].ts`
   - **CRITICAL**: Import `useLanguage` and include `language` in queryKey
   - Example: `queryKey: ['feature', language]`
4. Add translations to `/translations/en.ts` AND `/translations/de.ts` AND `/translations/fa.ts`
5. Create pure UI component using the hook
6. Use theme-aware colors with CSS variables

### Component Checklist
- [ ] Uses translation hook for all text
- [ ] Uses React Query hook for data
- [ ] Props are properly typed
- [ ] Uses CSS variables for ALL colors (no `text-black`, `bg-white`, `bg-[#hex]`)
- [ ] Includes `transition-colors duration-200` classes
- [ ] Tested in both light AND dark modes
- [ ] No business logic
- [ ] No direct API calls
- [ ] Responsive layout

### Service Layer Checklist
- [ ] Includes `getLocale()` helper method
- [ ] Has separate mock data methods per locale
- [ ] Mock data content matches locale language
- [ ] API service automatically adds Accept-Language header
- [ ] No hardcoded locale in service methods

### React Query Hook Checklist
- [ ] Imports `useLanguage` from LanguageContext
- [ ] Includes `language` in queryKey (e.g., `['feature', language]`)
- [ ] Uses spread operator for complex keys (e.g., `[...QUERY_KEYS.feature.list(params), language]`)
- [ ] Data automatically refetches when language changes

### Code Review Checklist
- [ ] No hardcoded strings
- [ ] No hardcoded colors (search for `text-black`, `bg-white`, `text-[#`, `bg-[#`)
- [ ] Tested in dark mode - no invisible text or blinding backgrounds
- [ ] All types defined
- [ ] API calls through service layer
- [ ] React Query used for data fetching
- [ ] Components are pure
- [ ] Proper error handling
- [ ] Loading states handled
- [ ] Responsive design
- [ ] Theme support
- [ ] Translations exist in English, German, and Farsi
- [ ] Language switching works correctly
- [ ] RTL support works for Farsi
