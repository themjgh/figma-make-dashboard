'use client';

import { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'sonner';
import { ThemeProvider } from '../contexts/ThemeContext';
import { LanguageProvider } from '../contexts/LanguageContext';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { InterestSection } from '../components/InterestSection';
import { TopTradersSection } from '../components/TopTradersSection';
import { IntelligencePipelineSection } from '../components/IntelligencePipelineSection';
import { WhoBenefitsSection } from '../components/WhoBenefitsSection';
import { PremiumSessionSection } from '../components/PremiumSessionSection';
import { FAQSection } from '../components/FAQSection';
import { Footer } from '../components/Footer';
import { LoginPage } from '../components/LoginPage';
import { Questionnaire } from '../components/Questionnaire';
import { Dashboard } from '../components/Dashboard';
import { UpgradePage } from '../components/UpgradePage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

type AppView = 'landing' | 'login' | 'questionnaire' | 'dashboard' | 'upgrade';

function AppContent() {
  const { isAuthenticated, isLoading, logout } = useAuth();
  const [currentView, setCurrentView] = useState<AppView>('landing');

  useEffect(() => {
    if (!isLoading) {
      if (isAuthenticated) {
        // Check if questionnaire is completed
        const questionnaireCompleted = localStorage.getItem('questionnaire_completed');
        if (questionnaireCompleted) {
          setCurrentView('dashboard');
        } else {
          setCurrentView('questionnaire');
        }
      } else {
        // Not authenticated, show landing page
        setCurrentView('landing');
      }
    }
  }, [isAuthenticated, isLoading]);

  const handleGetStarted = () => {
    setCurrentView('login');
  };

  const handleLoginSuccess = () => {
    setCurrentView('questionnaire');
  };

  const handleGoogleLoginSuccess = () => {
    // Skip questionnaire for Google login
    localStorage.setItem('questionnaire_completed', 'true');
    setCurrentView('dashboard');
  };

  const handleQuestionnaireComplete = () => {
    setCurrentView('dashboard');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const handleLogout = async () => {
    await logout();
    localStorage.removeItem('questionnaire_completed');
    setCurrentView('landing');
  };

  const handleNavigateToUpgrade = () => {
    setCurrentView('upgrade');
  };

  const handleNavigateToDashboard = () => {
    setCurrentView('dashboard');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="text-[var(--text-primary)]">Loading...</div>
      </div>
    );
  }

  if (currentView === 'dashboard') {
    return <Dashboard onLogout={handleLogout} onNavigateToUpgrade={handleNavigateToUpgrade} />;
  }

  if (currentView === 'upgrade') {
    return <UpgradePage onNavigateToDashboard={handleNavigateToDashboard} onLogout={handleLogout} />;
  }

  if (currentView === 'questionnaire') {
    return <Questionnaire onComplete={handleQuestionnaireComplete} onBack={handleBackToLanding} />;
  }

  if (currentView === 'login') {
    return <LoginPage onSuccess={handleLoginSuccess} onGoogleSuccess={handleGoogleLoginSuccess} onBack={handleBackToLanding} />;
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] transition-colors duration-200">
      <div className="w-full">
        <Header />
        <main className="w-full">
          <HeroSection onGetStartedClick={handleGetStarted} />
          <InterestSection />
          <TopTradersSection onGetStartedClick={handleGetStarted} />
          <IntelligencePipelineSection />
          <WhoBenefitsSection />
          <PremiumSessionSection />
          <FAQSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AuthProvider>
          <QueryClientProvider client={queryClient}>
            <AppContent />
            <Toaster position="top-right" richColors />
          </QueryClientProvider>
        </AuthProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}
