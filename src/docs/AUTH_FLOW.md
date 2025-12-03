# Authentication Flow Documentation

## Overview
Complete authentication flow implementation with login, signup, questionnaire, and dashboard following all project guidelines.

## User Flow

### 1. Landing Page
- User visits the application
- Sees marketing content (Hero, Features, Traders, FAQ, etc.)
- Clicks "Get Started" button

### 2. Login/Signup Page
- **Features:**
  - Email/password authentication
  - Google OAuth authentication
  - Toggle between Sign In and Sign Up modes
  - Form validation
  - Error handling with toast notifications
  - Responsive design with gradient background
  - Dark/light theme support

- **Components:**
  - `/components/LoginPage.tsx`
  - Email input field
  - Password field (sign up only)
  - Name field (sign up only)
  - Google login button with logo
  - Sign in/Sign up toggle
  - Privacy policy links

### 3. Questionnaire (Onboarding)
- **Purpose:** Personalize user experience based on trading preferences
- **Structure:** 3 questions, one per page
- **Features:**
  - Progress bar showing completion (33%, 66%, 100%)
  - Radio button selection for each question
  - Previous/Next navigation
  - Form validation per step
  - Finish button on last question

- **Questions:**
  1. **What brings you to Capirow today?**
     - Signal Provider (share trading signals)
     - Signal Receiver (follow trading signals)
     - Both provider and receiver

  2. **Trading Experience Level**
     - Beginner
     - Intermediate
     - Advanced
     - Expert

  3. **Primary Trading Goal**
     - Generate additional income
     - Long-term wealth growth
     - Learn trading strategies
     - Portfolio diversification

### 4. Dashboard
- **Features:**
  - Collapsible sidebar navigation
  - Mobile responsive with overlay
  - Theme toggle in sidebar
  - Language selector in header
  - User profile display
  - Pro upgrade banner

- **Navigation Sections:**
  - Dashboard
  - Profile Overview
  - Feed
  - Traders Hub (active by default)
  - Notifications
  - Support
  - Settings
  - Log Out

## Technical Implementation

### State Management
```typescript
type AppView = 'landing' | 'login' | 'questionnaire' | 'dashboard';

// App.tsx manages routing based on:
- isAuthenticated: from AuthContext
- questionnaire_completed: from localStorage
```

### Authentication Context
```typescript
// /contexts/AuthContext.tsx
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (request: LoginRequest) => Promise<void>;
  loginWithGoogle: (request: LoginWithGoogleRequest) => Promise<void>;
  signUp: (request: SignUpRequest) => Promise<void>;
  logout: () => Promise<void>;
}
```

### Services

#### Auth Service
```typescript
// /services/auth.service.ts
- login(email, password): Promise<AuthResponse>
- loginWithGoogle(idToken): Promise<AuthResponse>
- signUp(email, password, name): Promise<AuthResponse>
- logout(): Promise<void>
- getCurrentUser(): Promise<User | null>
```

#### Questionnaire Service
```typescript
// /services/questionnaire.service.ts
- submitAnswers(userId, answers): Promise<QuestionnaireResponse>
```

### Types
```typescript
// /types/api.ts

// Auth
export interface LoginRequest {
  email: string;
  password?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Questionnaire
export type UserRole = 'provider' | 'receiver' | 'both';
export type TradingExperience = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type TradingGoal = 'income' | 'growth' | 'learning' | 'diversification';

export interface QuestionnaireAnswers {
  role: UserRole | null;
  experience: TradingExperience | null;
  goal: TradingGoal | null;
}
```

## Translations

### English (`/translations/en.ts`)
```typescript
auth: {
  login: {
    title: 'One concise statement expressing Capirow\'s value',
    subtitle: 'Mission statement...',
    emailPlaceholder: 'Your Email Address',
    getStarted: 'Get Started',
    continueWithGoogle: 'Continue with Google',
    // ... more keys
  },
},
questionnaire: {
  welcome: 'Welcome to Capirow',
  subtitle: 'Help us personalize your trading experience',
  question1: { /* ... */ },
  question2: { /* ... */ },
  question3: { /* ... */ },
},
dashboard: {
  nav: {
    dashboard: 'Dashboard',
    tradersHub: 'Traders Hub',
    // ... more keys
  },
},
```

### German (`/translations/de.ts`)
- Complete German translations for all auth, questionnaire, and dashboard text
- Maintains same structure as English translations

## Local Storage

### Auth State
```typescript
localStorage.setItem('auth_token', token);
localStorage.setItem('user', JSON.stringify(user));
```

### Questionnaire State
```typescript
localStorage.setItem('questionnaire_completed', 'true');
```

### Language Preference
```typescript
localStorage.setItem('language', 'en' | 'de');
```

## Navigation Flow

```
Landing Page
    ↓
  [Click "Get Started"]
    ↓
Login/Signup Page
    ↓
  [Authenticate]
    ↓
Questionnaire (3 steps)
    ↓
  [Submit Answers]
    ↓
Dashboard
    ↓
  [Click "Log Out"]
    ↓
Back to Landing Page
```

## Component Architecture

### Pure Components
All components follow the pure component pattern:
- No business logic
- Only UI rendering
- Call services through context
- Use translation hook for all text
- Use theme variables for colors

### Example: LoginPage
```typescript
export function LoginPage({ onSuccess }: LoginPageProps) {
  const { t } = useTranslation();        // Translations
  const { login, signUp } = useAuth();   // Auth context
  const [email, setEmail] = useState(''); // Local state only
  
  // Only handles UI logic and calls auth service
  const handleEmailSubmit = async (e) => {
    await login({ email, password });
    onSuccess(); // Notify parent
  };
  
  return (/* JSX */);
}
```

## Styling

### Theme Variables
All components use CSS variables:
```css
bg-[var(--bg-primary)]
text-[var(--text-primary)]
border-[var(--border-default)]
bg-[var(--primary-default)]
hover:bg-[var(--primary-hover)]
```

### Transitions
Smooth theme transitions on all elements:
```typescript
className="transition-colors duration-200"
```

### Responsive Design
- Mobile-first approach
- Sidebar collapses on mobile
- Touch-friendly buttons
- Responsive grid layouts

## Error Handling

### Toast Notifications
```typescript
import { toast } from 'sonner@2.0.3';

// Success
toast.success('Successfully logged in');

// Error
toast.error('Authentication failed');
```

### Form Validation
- Email format validation
- Required field checks
- Step-by-step validation in questionnaire
- Disabled submit buttons during loading

## Mock Data

### Auth Service
- Generates mock user with avatar from Unsplash
- Creates mock token
- Stores in localStorage
- Returns AuthResponse

### Questionnaire Service
- Stores completion status in localStorage
- Returns success response

## API Endpoints

### Configured in `/config/api.config.ts`
```typescript
endpoints: {
  auth: {
    login: '/auth/login',
    signUp: '/auth/signup',
    googleLogin: '/auth/google',
    logout: '/auth/logout',
    me: '/auth/me',
  },
  questionnaire: {
    submit: '/questionnaire/submit',
  },
}
```

## Guidelines Compliance

### ✅ Architecture
- Separation of concerns
- Pure components
- API service layer
- Centralized configuration

### ✅ Translation System
- No hardcoded strings
- Full EN/DE support
- Type-safe translations

### ✅ Theme System
- CSS variables only
- Dark/light mode support
- Smooth transitions

### ✅ TypeScript
- Fully typed
- No `any` types
- Request/response interfaces

### ✅ Data Fetching
- Services handle all API calls
- Context manages auth state
- Mock data for demo

## Testing the Flow

### 1. Start Application
- Should show landing page
- Click "Get Started Free" button

### 2. Login/Signup
- Enter email: test@example.com
- Click "Get Started" or "Continue with Google"
- Should navigate to questionnaire

### 3. Questionnaire
- Answer question 1, click "Next"
- Answer question 2, click "Next"
- Answer question 3, click "Finish"
- Should navigate to dashboard

### 4. Dashboard
- Sidebar navigation works
- Theme toggle works
- Language selector works
- Click "Log Out" returns to landing page

### 5. State Persistence
- Refresh page after login → stays logged in
- Refresh after questionnaire → goes to dashboard
- Clear localStorage → returns to landing page

## Future Enhancements

### When Connecting Real API
1. Replace mock responses in services
2. Uncomment API service calls
3. Add proper error handling
4. Implement token refresh
5. Add session management

### Additional Features
- Password reset flow
- Email verification
- Social login (Facebook, Apple)
- Two-factor authentication
- Profile editing
- Session timeout

## Troubleshooting

### User Stuck in Questionnaire
- Clear localStorage: `localStorage.removeItem('questionnaire_completed')`
- Refresh page

### User Not Logged In After Signup
- Check browser console for errors
- Verify localStorage has auth_token
- Check AuthContext initialization

### Theme Not Switching
- Verify CSS variables in globals.css
- Check ThemeContext provider wraps App
- Ensure transition classes are applied

## Summary

**Complete authentication flow with:**
- ✅ Login/Signup page with email and Google OAuth
- ✅ 3-step onboarding questionnaire
- ✅ Full-featured dashboard with sidebar
- ✅ Complete EN/DE translations
- ✅ Dark/light theme support
- ✅ Mobile responsive design
- ✅ Type-safe implementation
- ✅ Pure component architecture
- ✅ Mock data for demo
- ✅ State persistence with localStorage
