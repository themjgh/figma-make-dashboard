import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { useAuth } from '../contexts/AuthContext';
import { questionnaireService } from '../services/questionnaire.service';
import type { QuestionnaireAnswers, UserRole, TradingExperience, TradingGoal } from '../types/api';
import { toast } from 'sonner@2.0.3';
import svgPaths from '../imports/svg-k63amx7z1f';

interface QuestionnaireProps {
  onComplete: () => void;
  onBack?: () => void;
}

export function Questionnaire({ onComplete, onBack }: QuestionnaireProps) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<QuestionnaireAnswers>({
    role: null,
    experience: null,
    goal: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    // Validate current step
    if (currentStep === 1 && !answers.role) {
      toast.error('Please select an option');
      return;
    }
    if (currentStep === 2 && !answers.experience) {
      toast.error('Please select an option');
      return;
    }
    if (currentStep === 3 && !answers.goal) {
      toast.error('Please select an option');
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    if (!user) return;

    setIsSubmitting(true);
    try {
      await questionnaireService.submitAnswers({
        userId: user.id,
        answers,
      });
      onComplete();
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit questionnaire');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderQuestion = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-8">
              {t.questionnaire.question1.title}
            </h2>
            <button
              type="button"
              onClick={() => setAnswers({ ...answers, role: 'provider' })}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-4 ${
                answers.role === 'provider'
                  ? 'border-[var(--primary-default)] bg-[var(--primary-default)]/10'
                  : 'border-[var(--border-default)] bg-[var(--bg-secondary)] hover:border-[var(--primary-default)]/50'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                answers.role === 'provider' ? 'border-[var(--primary-default)]' : 'border-[var(--border-default)]'
              }`}>
                {answers.role === 'provider' && (
                  <div className="w-3 h-3 rounded-full bg-[var(--primary-default)]" />
                )}
              </div>
              <span className="text-[var(--text-primary)] transition-colors duration-200">
                {t.questionnaire.question1.options.provider}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setAnswers({ ...answers, role: 'receiver' })}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-4 ${
                answers.role === 'receiver'
                  ? 'border-[var(--primary-default)] bg-[var(--primary-default)]/10'
                  : 'border-[var(--border-default)] bg-[var(--bg-secondary)] hover:border-[var(--primary-default)]/50'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                answers.role === 'receiver' ? 'border-[var(--primary-default)]' : 'border-[var(--border-default)]'
              }`}>
                {answers.role === 'receiver' && (
                  <div className="w-3 h-3 rounded-full bg-[var(--primary-default)]" />
                )}
              </div>
              <span className="text-[var(--text-primary)] transition-colors duration-200">
                {t.questionnaire.question1.options.receiver}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setAnswers({ ...answers, role: 'both' })}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-4 ${
                answers.role === 'both'
                  ? 'border-[var(--primary-default)] bg-[var(--primary-default)]/10'
                  : 'border-[var(--border-default)] bg-[var(--bg-secondary)] hover:border-[var(--primary-default)]/50'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                answers.role === 'both' ? 'border-[var(--primary-default)]' : 'border-[var(--border-default)]'
              }`}>
                {answers.role === 'both' && (
                  <div className="w-3 h-3 rounded-full bg-[var(--primary-default)]" />
                )}
              </div>
              <span className="text-[var(--text-primary)] transition-colors duration-200">
                {t.questionnaire.question1.options.both}
              </span>
            </button>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-8">
              {t.questionnaire.question2.title}
            </h2>
            {(['beginner', 'intermediate', 'advanced', 'expert'] as TradingExperience[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setAnswers({ ...answers, experience: level })}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-4 ${
                  answers.experience === level
                    ? 'border-[var(--primary-default)] bg-[var(--primary-default)]/10'
                    : 'border-[var(--border-default)] bg-[var(--bg-secondary)] hover:border-[var(--primary-default)]/50'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  answers.experience === level ? 'border-[var(--primary-default)]' : 'border-[var(--border-default)]'
                }`}>
                  {answers.experience === level && (
                    <div className="w-3 h-3 rounded-full bg-[var(--primary-default)]" />
                  )}
                </div>
                <span className="text-[var(--text-primary)] transition-colors duration-200">
                  {t.questionnaire.question2.options[level]}
                </span>
              </button>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-[var(--text-primary)] transition-colors duration-200 mb-8">
              {t.questionnaire.question3.title}
            </h2>
            {(['income', 'growth', 'learning', 'diversification'] as TradingGoal[]).map((goal) => (
              <button
                key={goal}
                type="button"
                onClick={() => setAnswers({ ...answers, goal })}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center gap-4 ${
                  answers.goal === goal
                    ? 'border-[var(--primary-default)] bg-[var(--primary-default)]/10'
                    : 'border-[var(--border-default)] bg-[var(--bg-secondary)] hover:border-[var(--primary-default)]/50'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  answers.goal === goal ? 'border-[var(--primary-default)]' : 'border-[var(--border-default)]'
                }`}>
                  {answers.goal === goal && (
                    <div className="w-3 h-3 rounded-full bg-[var(--primary-default)]" />
                  )}
                </div>
                <span className="text-[var(--text-primary)] transition-colors duration-200">
                  {t.questionnaire.question3.options[goal]}
                </span>
              </button>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] transition-colors duration-200 flex items-center justify-center p-8">
      <div className="w-full max-w-3xl">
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
        <div className="flex items-center gap-[7.56px] mb-12">
          <div className="h-[21.171px] relative shrink-0 w-[39px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 22">
              <g clipPath="url(#clip0_questionnaire_logo)">
                <path d={svgPaths.p3e70eb80} fill="var(--fill-0, #2262FF)" />
                <path d={svgPaths.p3abb0900} fill="var(--fill-0, #2262FF)" />
              </g>
              <defs>
                <clipPath id="clip0_questionnaire_logo">
                  <rect fill="white" height="21.1714" width="39" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <p className="font-['Sulphur_Point:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[var(--text-primary)] text-[23.934px] text-center text-nowrap whitespace-pre transition-colors duration-200">
            {t.nav.logo}
          </p>
        </div>

        {/* Title */}
        <h1 className="text-[var(--text-primary)] transition-colors duration-200 mb-3">
          {t.questionnaire.welcome}
        </h1>
        <p className="text-[var(--text-secondary)] transition-colors duration-200 mb-12">
          {t.questionnaire.subtitle}
        </p>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="h-2 bg-[var(--bg-secondary)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#4A7FFF] to-[#7B5FFF] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="mb-12">
          {renderQuestion()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="flex-1 px-6 py-3 rounded-lg bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] border border-[var(--border-default)] text-[var(--text-primary)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t.questionnaire.buttons.previous}
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={isSubmitting}
            className="flex-1 px-6 py-3 rounded-lg bg-[var(--primary-default)] hover:bg-[var(--primary-hover)] active:bg-[var(--primary-pressed)] text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting
              ? '...'
              : currentStep === totalSteps
              ? t.questionnaire.buttons.finish
              : t.questionnaire.buttons.next}
          </button>
        </div>
      </div>
    </div>
  );
}
