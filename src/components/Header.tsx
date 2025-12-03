import svgPaths from "../imports/svg-k63amx7z1f";
import { useTranslation } from "../hooks/useTranslation";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSelector } from "./LanguageSelector";

function Logo() {
  const { t } = useTranslation();
  
  return (
    <div className="content-stretch flex gap-[7.56px] h-[24px] items-start relative shrink-0 w-[135.56px]">
      <div className="h-[21.171px] relative shrink-0 w-[39px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39 22">
          <g clipPath="url(#clip0_1_2286)">
            <path d={svgPaths.p3e70eb80} fill="var(--fill-0, #2262FF)" />
            <path d={svgPaths.p3abb0900} fill="var(--fill-0, #2262FF)" />
          </g>
          <defs>
            <clipPath id="clip0_1_2286">
              <rect fill="white" height="21.1714" width="39" />
            </clipPath>
          </defs>
        </svg>
      </div>
      <p className="font-['Sulphur_Point:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[var(--text-primary)] text-[23.934px] text-center text-nowrap whitespace-pre">{t.nav.logo}</p>
    </div>
  );
}

function NavDot() {
  return (
    <div className="relative shrink-0 size-[3px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
        <circle cx="1.5" cy="1.5" fill="var(--fill-0, #366BEA)" r="1.5" />
      </svg>
    </div>
  );
}

function Navigation() {
  const { t } = useTranslation();
  
  return (
    <nav className="content-stretch flex gap-[12px] items-center relative shrink-0">
      <a href="#who-we-are" className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] relative shrink-0 text-[var(--text-secondary)] text-[16px] text-nowrap tracking-[0.2px] whitespace-pre hover:text-[var(--primary-default)] transition-colors">
        {t.nav.whoWeAre}
      </a>
      <NavDot />
      <a href="#why-choose-us" className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] relative shrink-0 text-[var(--text-secondary)] text-[16px] text-nowrap tracking-[0.2px] whitespace-pre hover:text-[var(--primary-default)] transition-colors">
        {t.nav.whyChooseUs}
      </a>
      <NavDot />
      <a href="#top-traders" className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] relative shrink-0 text-[var(--text-secondary)] text-[16px] text-nowrap tracking-[0.2px] whitespace-pre hover:text-[var(--primary-default)] transition-colors">
        {t.nav.topTraders}
      </a>
      <NavDot />
      <a href="#who-benefits" className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] relative shrink-0 text-[var(--text-secondary)] text-[16px] text-nowrap tracking-[0.2px] whitespace-pre hover:text-[var(--primary-default)] transition-colors">
        {t.nav.whoBenefits}
      </a>
      <NavDot />
      <a href="#faq" className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] relative shrink-0 text-[var(--text-secondary)] text-[16px] text-nowrap tracking-[0.2px] whitespace-pre hover:text-[var(--primary-default)] transition-colors">
        {t.nav.faq}
      </a>
      <NavDot />
      <a href="#contact" className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] relative shrink-0 text-[var(--text-secondary)] text-[16px] text-nowrap tracking-[0.2px] whitespace-pre hover:text-[var(--primary-default)] transition-colors">
        {t.nav.contact}
      </a>
    </nav>
  );
}

function GetStartedButton() {
  const { t } = useTranslation();
  
  return (
    <button className="bg-[var(--primary-default)] box-border content-stretch flex gap-[8px] items-center justify-center p-[14px] relative rounded-[10px] shrink-0 w-[158px] hover:bg-[var(--primary-hover)] transition-colors cursor-pointer">
      <div className="flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-nowrap text-[var(--text-inverse)] tracking-[0.2px]">
        <p className="leading-[1.6] whitespace-pre">{t.buttons.getStarted}</p>
      </div>
    </button>
  );
}

export function Header() {
  return (
    <header className="w-full py-8 px-4 lg:px-8 bg-[var(--bg-secondary)] border-b border-[var(--border-divider)] transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        <Logo />
        <Navigation />
        <div className="flex items-center gap-3">
          <LanguageSelector />
          <ThemeToggle />
          <GetStartedButton />
        </div>
      </div>
    </header>
  );
}
