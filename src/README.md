# Capirow User Dashboard - Next.js 14

A modern trading/investment platform dashboard built with **Next.js 14 App Router**, featuring comprehensive multi-language support (EN/DE/FA), dark mode, and a robust API architecture.

## 🚀 Features

- **Next.js 14 App Router** - Latest Next.js features with server and client components
- **Multi-Language Support** - English, German, and Farsi with full RTL support
- **Dark Mode** - Comprehensive theme system with smooth transitions
- **Trading Dashboard** - Complete investor and trader views with real-time data
- **Signal Management** - Trading signals with performance tracking
- **Auto-Trading** - Automated trading configuration and management
- **Follower Analytics** - Track and manage your followers
- **React Query** - Efficient data fetching, caching, and state management
- **TypeScript** - Full type safety throughout the application
- **Responsive Design** - Mobile-first approach with Tailwind CSS

## 🛠 Tech Stack

- **Framework**: Next.js 14.2.21
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.0
- **State Management**: TanStack Query (React Query)
- **UI Components**: Radix UI + Custom components
- **Charts**: Recharts + TradingView Lightweight Charts
- **Icons**: Lucide React
- **Notifications**: Sonner
- **Forms**: React Hook Form

## 📦 Getting Started

### Prerequisites

- **Node.js** 18+ 
- **npm** or **yarn** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/themjgh/figma-make-dashboard.git
cd figma-make-dashboard

# Install dependencies
npm install
# or
yarn install
# or
pnpm install

# Run the development server
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
├── app/                    # Next.js 14 app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page (landing + dashboard routing)
│   └── globals.css        # Global styles & theme variables
├── components/            # React components
│   ├── ui/               # Reusable UI components (Radix UI based)
│   └── figma/            # Figma-imported components
├── hooks/                # Custom React hooks (useTranslation, useTraders, etc.)
├── services/             # API service layer (auth, traders, signals, etc.)
├── config/               # Configuration files (API, theme)
├── types/                # TypeScript type definitions
├── translations/         # i18n translation files (en, de, fa)
├── contexts/             # React contexts (Auth, Theme, Language)
├── utils/                # Utility functions
├── docs/                 # Documentation (Auth Flow, Theme System, etc.)
└── guidelines/           # Project architecture guidelines
```

## 🏗 Architecture Principles

### Translation System
- **No hardcoded strings** - All user-facing text from translation files
- Support for EN, DE, FA languages
- Automatic RTL for Farsi
- Type-safe translations with TypeScript

### API Layer
- Dedicated service layer for all API calls
- TypeScript types for all requests/responses
- React Query for data fetching and caching
- Centralized API configuration
- Automatic locale headers

### Component Design
- Pure UI components
- No business logic in components
- Props-based data flow
- Theme-aware with CSS variables

### Dark Mode
- CSS variable-based theming
- Smooth transitions
- System preference detection
- Persistent user choice

## 📝 Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 🌍 Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Configuration (Optional - defaults to mock data)
NEXT_PUBLIC_API_URL=https://api.capirow.com/v1
```

## 📚 Documentation

- [Authentication Flow](./docs/AUTH_FLOW.md)
- [Theme System](./docs/THEME_SYSTEM.md)
- [Farsi Support & RTL](./docs/FARSI_SUPPORT.md)
- [API Locale Pattern](./docs/LOCALE_API_PATTERN.md)
- [Complete Guidelines](./guidelines/Guidelines.md)

## 🎯 Key Features Breakdown

### Landing Page
- Hero section with CTA
- Interest selection cards
- Top traders showcase
- Intelligence pipeline
- Who benefits section
- Premium session info
- FAQ section

### Dashboard (Post-Login)
- **Investor View**: Portfolio overview, followed traders, signals feed
- **Trader View**: Performance metrics, followers, signal publishing
- **Auto-Trade Settings**: Configure automated trading parameters
- **Notifications**: Real-time updates
- **Multi-Account Support**: Connect multiple trading accounts

### Authentication
- Email/Password login
- Google OAuth integration
- Onboarding questionnaire
- Role-based access (Investor/Trader)

## 🧪 Development Guidelines

See [Guidelines.md](./guidelines/Guidelines.md) for complete architecture and development guidelines including:
- Translation system requirements
- API layer structure
- Component responsibilities
- Data fetching with React Query
- TypeScript conventions
- Theme system usage
- Dark mode compatibility
- RTL support for Farsi

## 🤝 Contributing

This is a private project. For any questions or issues, please contact the development team.

## 📄 License

Private - All rights reserved © Capirow

## 📞 Contact

- Website: [capirow.com](https://capirow.com)
- Support: support@capirow.com

---

**Note**: This project was converted from a Figma Make prototype to a production-ready Next.js 14 application, maintaining all architectural principles and design fidelity.
