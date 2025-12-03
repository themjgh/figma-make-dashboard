# Farsi Language & RTL Support

## Overview
The application now has full support for Farsi (Persian) language with automatic RTL (right-to-left) layout support.

## What Was Added

### 1. Translation File
- **File**: `/translations/fa.ts`
- **Content**: Complete Farsi translations for all UI text matching English and German structure
- **Type Safety**: Implements the same `TranslationKeys` interface as EN and DE

### 2. Language Context Updates
- **File**: `/contexts/LanguageContext.tsx`
- **Changes**:
  - Added `'fa'` to the `Language` type
  - Added `isRTL` boolean to context
  - Automatic `dir` attribute management (`rtl` for Farsi, `ltr` for EN/DE)
  - Language detection now supports Farsi in localStorage

### 3. Translation Hook Updates
- **File**: `/hooks/useTranslation.ts`
- **Changes**:
  - Imports Farsi translations
  - Returns `isRTL` flag for components that need RTL-aware logic
  - Automatically provides correct translations based on selected language

### 4. Language Selector Component
- **File**: `/components/LanguageSelector.tsx`
- **Changes**:
  - Converted from toggle button to dropdown menu
  - Shows three languages: English, German (Deutsch), Farsi (فارسی)
  - Displays native language labels
  - Shows checkmark for currently selected language

### 5. Service Layer Updates
All services updated to support Farsi locale:

- **`/services/api.service.ts`**: Already dynamic, automatically handles FA locale header
- **`/services/traders.service.ts`**: Added `getMockTradersFA()` method
- **`/services/faqs.service.ts`**: Added `getMockFAQsFA()` method
- **`/services/auth.service.ts`**: Updated locale type to include `'fa'`
- **`/services/questionnaire.service.ts`**: Updated locale type to include `'fa'`

### 6. Styling Updates
- **File**: `/styles/globals.css`
- **Changes**: Added comment about RTL support (automatic via Tailwind)

### 7. Documentation Updates
- **File**: `/guidelines/Guidelines.md`
- **Changes**:
  - Updated all locale references to include Farsi
  - Added RTL support section
  - Updated code examples to show Farsi locale handling
  - Updated checklists to include Farsi and RTL

## How It Works

### Automatic RTL Detection
```typescript
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { language, isRTL } = useLanguage();
  
  // isRTL is true when language === 'fa'
  // HTML dir attribute is automatically set to 'rtl' or 'ltr'
}
```

### Language Switching
Users can switch between languages using the `LanguageSelector` component in the header:
1. Click the language button (shows current language)
2. Dropdown menu appears with EN, DE, FA options
3. Select a language
4. Entire app updates immediately
5. Preference saved to localStorage
6. HTML `lang` and `dir` attributes update automatically

### RTL Layout
When Farsi is selected:
- `document.documentElement.dir` is set to `'rtl'`
- `document.documentElement.lang` is set to `'fa'`
- Tailwind CSS automatically handles most RTL adjustments
- Text flows right-to-left
- UI elements mirror appropriately

## Translation Content

The Farsi translations include:
- ✅ Navigation menu items
- ✅ Buttons and CTAs
- ✅ Hero section
- ✅ Interest section
- ✅ Top traders section
- ✅ Intelligence pipeline
- ✅ Features
- ✅ Why choose us
- ✅ Who benefits
- ✅ Premium session
- ✅ FAQ questions and answers
- ✅ Authentication flow
- ✅ Questionnaire
- ✅ Dashboard navigation

## Mock Data

Mock data returns localized content based on the current language:
- Trader data uses same names/numbers (language-neutral)
- FAQ questions and answers are fully translated to Farsi
- Category labels remain consistent across all languages

## Testing RTL Support

To test Farsi and RTL support:
1. Open the application
2. Click the language selector in the header
3. Select "فارسی" (Farsi)
4. Verify:
   - All text is in Farsi
   - Layout flows right-to-left
   - Navigation is properly mirrored
   - Forms and inputs work correctly
   - Dropdowns and modals appear correctly

## Browser Support

RTL support works in all modern browsers:
- ✅ Chrome/Edge
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

## Adding New Translations

When adding new text to the app:
1. Add to `/translations/en.ts`
2. Add matching German translation to `/translations/de.ts`
3. Add matching Farsi translation to `/translations/fa.ts`
4. TypeScript will enforce structure consistency

## Best Practices

### DO:
- ✅ Use the translation system for all user-facing text
- ✅ Test with Farsi enabled to ensure RTL works correctly
- ✅ Keep translations synchronized across all three languages
- ✅ Use `isRTL` flag when needed for RTL-specific logic

### DON'T:
- ❌ Hardcode text strings
- ❌ Assume left-to-right layout
- ❌ Use CSS that breaks RTL (e.g., hardcoded `left` positions)
- ❌ Forget to add Farsi translations when adding new features

## Known Considerations

1. **Font Support**: System fonts generally support Persian/Farsi characters well. Consider using a web font like "Vazir" or "Shabnam" for better Farsi typography if needed.

2. **Number Formatting**: Currently using Western Arabic numerals (0-9). Persian uses Eastern Arabic numerals (۰-۹). Can be added if needed.

3. **Date Formatting**: Using standard dates. Consider adding Persian calendar support if required.

4. **Bi-directional Text**: If mixing English and Farsi in the same text block, use proper Unicode bidirectional markers.

## Future Enhancements

Potential improvements for Farsi support:
- [ ] Add Persian calendar option
- [ ] Use Eastern Arabic numerals (۰-۹)
- [ ] Add Farsi-optimized web font
- [ ] Localized date/time formatting
- [ ] Currency formatting for Iranian Rial (IRR)
