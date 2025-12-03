import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';
import svgPaths from '../imports/svg-k63amx7z1f';

interface LoginPageProps {
  onSuccess: () => void;
  onGoogleSuccess?: () => void;
  onBack?: () => void;
}

export function LoginPage({ onSuccess, onGoogleSuccess, onBack }: LoginPageProps) {
  const { t } = useTranslation();
  const { login, loginWithGoogle, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error(isSignUp ? 'Please enter your email and name' : 'Please enter your email');
      return;
    }

    setIsLoading(true);
    try {
      if (isSignUp) {
        await signUp({ email, password: password || 'mock_password', name: name || email.split('@')[0] });
      } else {
        await login({ email, password: password || 'mock_password' });
      }
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      await loginWithGoogle({ idToken: 'mock_google_token' });
      // Use separate callback for Google login to skip questionnaire
      if (onGoogleSuccess) {
        onGoogleSuccess();
      } else {
        onSuccess();
      }
    } catch (error: any) {
      toast.error(error.message || 'Google authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] transition-colors duration-200 flex">
      {/* Left side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Back Button */}
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-colors duration-200 mb-8"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {t.buttons.back}
            </button>
          )}

          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="h-[32px] relative shrink-0 w-[59px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 22">
                <g clipPath="url(#clip0_login_logo)">
                  <path d={svgPaths.p3e70eb80} fill="#2262FF" />
                  <path d={svgPaths.p3abb0900} fill="#2262FF" />
                </g>
                <defs>
                  <clipPath id="clip0_login_logo">
                    <rect fill="white" height="21.1714" width="39" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <span className="text-[var(--text-primary)] transition-colors duration-200">{t.nav.logo}</span>
          </div>

          {/* Title */}
          <h1 className="text-[var(--text-primary)] transition-colors duration-200 mb-3">
            {t.auth.login.title}
          </h1>
          <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-8">
            {t.auth.login.subtitle}
          </p>

          {/* Form */}
          <form onSubmit={handleEmailSubmit} className="space-y-4 mb-6">
            {isSignUp && (
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] transition-colors duration-200 focus:outline-none focus:border-[var(--primary-default)]"
              />
            )}
            <input
              type="email"
              placeholder={t.auth.login.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] transition-colors duration-200 focus:outline-none focus:border-[var(--primary-default)]"
            />
            {isSignUp && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-default)] text-[var(--text-primary)] placeholder-[var(--text-tertiary)] transition-colors duration-200 focus:outline-none focus:border-[var(--primary-default)]"
              />
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full px-6 py-3 rounded-lg bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] active:bg-[var(--primary-pressed)] text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '...' : t.auth.login.getStarted}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[var(--border-divider)] transition-colors duration-200" />
            <span className="text-[var(--text-tertiary)] transition-colors duration-200">{t.auth.login.or}</span>
            <div className="flex-1 h-px bg-[var(--border-divider)] transition-colors duration-200" />
          </div>

          {/* Google Login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full px-6 py-3 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            {t.auth.login.continueWithGoogle}
          </button>

          {/* Toggle Sign Up/Sign In */}
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-[var(--text-secondary)] hover:text-[var(--primary-default)] transition-colors duration-200"
            >
              {isSignUp ? t.auth.login.alreadyHaveAccount : t.auth.login.dontHaveAccount}{' '}
              <span className="text-[var(--primary-default)]">
                {isSignUp ? t.auth.login.signIn : t.auth.login.signUp}
              </span>
            </button>
          </div>

          {/* Privacy Policy */}
          <p className="mt-8 text-center text-[var(--text-tertiary)] transition-colors duration-200">
            {t.auth.login.privacyText}{' '}
            <a href="#" className="text-[var(--primary-default)] hover:underline">
              {t.auth.login.privacyPolicy}
            </a>{' '}
            {t.auth.login.and}{' '}
            <a href="#" className="text-[var(--primary-default)] hover:underline">
              {t.auth.login.termsOfService}
            </a>
          </p>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761850167081-473019536383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaW5nJTIwZmluYW5jZSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NjQyODc3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Trading dashboard"
            className="w-full h-full object-cover"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#4A7FFF]/60 via-[#7B5FFF]/50 to-[#9B4FFF]/40" />
        </div>
      </div>
    </div>
  );
}
