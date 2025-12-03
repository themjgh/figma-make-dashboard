# Capirow User Dashboard

A modern trading/investment platform dashboard built with Next.js 14, featuring comprehensive multi-language support, dark mode, and a robust API architecture.

## Features

- **Next.js 14 App Router** - Latest Next.js features with server and client components
- **Multi-Language Support** - English, German, and Farsi (with RTL support)
- **Dark Mode** - Comprehensive theme system with smooth transitions
- **Trading Dashboard** - Complete investor and trader views
- **Signal Management** - Real-time trading signals with performance tracking
- **Auto-Trading** - Automated trading configuration and management
- **Follower Analytics** - Track and manage your followers
- **React Query** - Efficient data fetching and caching
- **TypeScript** - Full type safety throughout the application
- **Responsive Design** - Mobile-first approach with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.0
- **State Management**: React Query (TanStack Query)
- **UI Components**: Radix UI + Custom components
- **Charts**: Recharts + TradingView Lightweight Charts
- **Icons**: Lucide React
- **Notifications**: Sonner

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/themjgh/user-dashboard.git
cd user-dashboard

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
├── app/                    # Next.js 14 app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── figma/            # Figma-imported components
├── hooks/                # Custom React hooks
├── services/             # API service layer
├── config/               # Configuration files
├── types/                # TypeScript definitions
├── translations/         # i18n translation files
├── contexts/             # React contexts
├── utils/                # Utility functions
└── docs/                 # Documentation

```

## Architecture Principles

### Translation System
- **No hardcoded strings** - All text from translation files
- Support for EN, DE, FA languages
- Automatic RTL for Farsi

### API Layer
- Dedicated service layer for all API calls
- TypeScript types for all requests/responses
- React Query for data fetching
- Centralized API configuration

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

## Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Configuration (Optional - defaults to mock data)
NEXT_PUBLIC_API_URL=https://api.capirow.com/v1
```

## Documentation

- [Authentication Flow](./docs/AUTH_FLOW.md)
- [Theme System](./docs/THEME_SYSTEM.md)
- [Farsi Support](./docs/FARSI_SUPPORT.md)
- [API Locale Pattern](./docs/LOCALE_API_PATTERN.md)

## Guidelines

See [Guidelines.md](./guidelines/Guidelines.md) for complete architecture and development guidelines.

## License

Private - All rights reserved

## Contact

- Website: [capirow.com](https://capirow.com)
- Email: support@capirow.com
