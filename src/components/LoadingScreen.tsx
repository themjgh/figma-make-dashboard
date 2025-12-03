import { useEffect, useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import svgPaths from '../imports/svg-k63amx7z1f';

export function LoadingScreen() {
  const { t } = useTranslation();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 1500; // 1.5 seconds
    const interval = 20; // Update every 20ms
    const steps = duration / interval;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-[var(--bg-primary)] transition-colors duration-200 flex flex-col items-center justify-center z-50 animate-fadeIn">
      {/* Logo */}
      <div className="mb-12 animate-pulse flex items-center gap-[10px]">
        <div className="h-[42px] relative shrink-0 w-[78px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 22">
            <g clipPath="url(#clip0_loading_logo)">
              <path d={svgPaths.p3e70eb80} fill="#2262FF" />
              <path d={svgPaths.p3abb0900} fill="#2262FF" />
            </g>
            <defs>
              <clipPath id="clip0_loading_logo">
                <rect fill="white" height="21.1714" width="39" />
              </clipPath>
            </defs>
          </svg>
        </div>
        <p className="font-['Sulphur_Point:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[var(--text-primary)] text-[40px] text-center text-nowrap whitespace-pre transition-colors duration-200">
          {t.nav.logo}
        </p>
      </div>

      {/* Progress Bar Container */}
      <div className="w-[280px] lg:w-[360px] h-[6px] bg-[var(--bg-tertiary)] transition-colors duration-200 rounded-full overflow-hidden shadow-lg">
        {/* Progress Bar Fill */}
        <div
          className="h-full bg-gradient-to-r from-[#2262FF] via-[#366BEA] to-[#4A7FFF] transition-all duration-100 ease-out rounded-full shadow-[0_0_15px_rgba(54,107,234,0.6)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress Percentage */}
      <div className="mt-6 text-[var(--text-secondary)] transition-colors duration-200 text-[14px] font-medium">
        {Math.round(progress)}%
      </div>
    </div>
  );
}
