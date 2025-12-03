# Locale-Aware API Pattern

## Overview
All API requests automatically include an `Accept-Language` header based on the user's current language preference. Mock data returned from services must match the requested locale.

## How It Works

### 1. Automatic Locale Headers
The API service automatically adds the `Accept-Language` header to all requests:

```typescript
// services/api.service.ts
private getLocale(): string {
  const language = localStorage.getItem('language') || 'en';
  return language.toUpperCase(); // EN, DE
}

private getHeaders(customHeaders?: Record<string, string>): HeadersInit {
  const headers: Record<string, string> = {
    ...this.defaultHeaders,
    'Accept-Language': this.getLocale(), // Automatically included
    ...customHeaders,
  };
  // ...
}
```

**What this means:**
- ✅ No manual header management needed
- ✅ Locale is automatically synced with user preference
- ✅ All requests include the correct language header
- ✅ Format: Uppercase (EN, DE)

### 2. Locale-Specific Mock Data
Services must return data in the requested locale:

```typescript
// services/faqs.service.ts
class FAQsService {
  // Helper to get current locale
  private getLocale(): 'en' | 'de' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de';
  }

  // Main method checks locale and returns appropriate data
  private async getMockFAQs(params?: GetFAQsRequest): Promise<GetFAQsResponse> {
    const locale = this.getLocale();
    const mockFAQs: FAQ[] = locale === 'de' 
      ? this.getMockFAQsDE() 
      : this.getMockFAQsEN();
    
    // ... filter and return
  }

  // English mock data
  private getMockFAQsEN(): FAQ[] {
    return [
      {
        id: '1',
        question: 'What is a copy trader?',
        answer: 'A copy trader is someone who automatically replicates...',
        category: 'general',
      },
      // More English FAQs...
    ];
  }

  // German mock data
  private getMockFAQsDE(): FAQ[] {
    return [
      {
        id: '1',
        question: 'Was ist ein Copy-Trader?',
        answer: 'Ein Copy-Trader ist jemand, der automatisch repliziert...',
        category: 'general',
      },
      // More German FAQs...
    ];
  }
}
```

## Implementation Checklist

### For Each Service File:

#### 1. Add Locale Helper
```typescript
private getLocale(): 'en' | 'de' {
  const language = localStorage.getItem('language') || 'en';
  return language as 'en' | 'de';
}
```

#### 2. Create Locale-Specific Mock Methods
```typescript
private getMock[Feature]EN(): [Type][] {
  // English content
}

private getMock[Feature]DE(): [Type][] {
  // German content (same structure, translated strings)
}
```

#### 3. Use Locale in Main Method
```typescript
private async getMock[Feature](params?: Request): Promise<Response> {
  const locale = this.getLocale();
  const mockData: Type[] = locale === 'de' 
    ? this.getMock[Feature]DE() 
    : this.getMock[Feature]EN();
  
  // Process and return
}
```

## Example: Creating a New Service

### Step 1: Define Types
```typescript
// types/api.ts
export interface Article {
  id: string;
  title: string;
  content: string;
  author: string;
}

export interface GetArticlesResponse {
  articles: Article[];
}
```

### Step 2: Create Service with Locale Support
```typescript
// services/articles.service.ts
import { apiService } from './api.service';
import type { GetArticlesResponse, Article } from '../types/api';

class ArticlesService {
  private getLocale(): 'en' | 'de' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de';
  }

  async getArticles(): Promise<GetArticlesResponse> {
    // In production: const response = await apiService.get<GetArticlesResponse>('/articles');
    // The Accept-Language header is automatically included by apiService
    
    // For demo: return locale-specific mock data
    return this.getMockArticles();
  }

  private async getMockArticles(): Promise<GetArticlesResponse> {
    const locale = this.getLocale();
    const articles: Article[] = locale === 'de' 
      ? this.getMockArticlesDE() 
      : this.getMockArticlesEN();
    
    return { articles };
  }

  private getMockArticlesEN(): Article[] {
    return [
      {
        id: '1',
        title: 'Getting Started with Trading',
        content: 'Learn the basics of copy trading...',
        author: 'John Doe',
      },
      {
        id: '2',
        title: 'Risk Management Tips',
        content: 'Understanding how to manage risk...',
        author: 'Jane Smith',
      },
    ];
  }

  private getMockArticlesDE(): Article[] {
    return [
      {
        id: '1',
        title: 'Erste Schritte im Handel',
        content: 'Lernen Sie die Grundlagen des Copy-Tradings...',
        author: 'John Doe',
      },
      {
        id: '2',
        title: 'Risikomanagement-Tipps',
        content: 'Verstehen, wie man Risiken verwaltet...',
        author: 'Jane Smith',
      },
    ];
  }
}

export const articlesService = new ArticlesService();
```

## Benefits

### For Development
- ✅ Consistent pattern across all services
- ✅ Easy to test with different locales
- ✅ Clear separation of concerns
- ✅ Type-safe locale handling

### For Production
- ✅ Automatic locale synchronization
- ✅ No duplicate header logic
- ✅ Seamless transition from mock to real API
- ✅ Backend receives correct locale preference

### For Users
- ✅ Instant language switching
- ✅ All content respects language preference
- ✅ Consistent experience across UI and data

## Testing

### Test Locale Switching
```typescript
// 1. Switch to German
localStorage.setItem('language', 'de');

// 2. Make API call
const response = await articlesService.getArticles();

// 3. Verify German content
console.log(response.articles[0].title); // "Erste Schritte im Handel"

// 4. Switch to English
localStorage.setItem('language', 'en');

// 5. Make API call
const response2 = await articlesService.getArticles();

// 6. Verify English content
console.log(response2.articles[0].title); // "Getting Started with Trading"
```

### Verify Headers in Production
When connecting to real API:
```typescript
// The Accept-Language header will be automatically included
// Network tab will show:
// Accept-Language: EN (when language is 'en')
// Accept-Language: DE (when language is 'de')
```

## Common Mistakes to Avoid

### ❌ Don't Hardcode Language
```typescript
// BAD
private getMockData() {
  return this.getMockDataEN(); // Always returns English
}
```

### ✅ Use Locale Detection
```typescript
// GOOD
private getMockData() {
  const locale = this.getLocale();
  return locale === 'de' ? this.getMockDataDE() : this.getMockDataEN();
}
```

### ❌ Don't Manually Add Locale Header
```typescript
// BAD
const response = await apiService.get('/data', {}, {
  'Accept-Language': 'EN' // Don't do this - it's automatic
});
```

### ✅ Let API Service Handle Headers
```typescript
// GOOD
const response = await apiService.get('/data');
// Accept-Language header is automatically included
```

### ❌ Don't Mix Languages in Mock Data
```typescript
// BAD
private getMockDataDE(): Article[] {
  return [
    {
      title: 'German Title',
      content: 'English content here', // Mixed languages!
    }
  ];
}
```

### ✅ Keep All Content in Same Language
```typescript
// GOOD
private getMockDataDE(): Article[] {
  return [
    {
      title: 'Deutscher Titel',
      content: 'Deutscher Inhalt hier', // All German
    }
  ];
}
```

## Migration from Single Language

### Before (English Only)
```typescript
class MyService {
  private getMockData() {
    return [
      { id: '1', name: 'Item 1', description: 'Description here' }
    ];
  }
}
```

### After (Multi-Language)
```typescript
class MyService {
  private getLocale(): 'en' | 'de' {
    const language = localStorage.getItem('language') || 'en';
    return language as 'en' | 'de';
  }

  private getMockData() {
    const locale = this.getLocale();
    return locale === 'de' ? this.getMockDataDE() : this.getMockDataEN();
  }

  private getMockDataEN() {
    return [
      { id: '1', name: 'Item 1', description: 'Description here' }
    ];
  }

  private getMockDataDE() {
    return [
      { id: '1', name: 'Artikel 1', description: 'Beschreibung hier' }
    ];
  }
}
```

## Summary

**Key Principles:**
1. API service automatically adds `Accept-Language` header
2. Services return locale-specific mock data
3. Each locale has its own mock data method
4. Locale is retrieved from localStorage
5. No manual locale header management needed
6. All user-facing strings are translated

**Result:**
✨ Seamless multi-language support with zero configuration in components
