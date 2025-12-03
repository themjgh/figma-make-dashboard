import { useTranslation } from "../hooks/useTranslation";
import imgEarnInterest1 from "figma:asset/2faab019cc69a53cddda3496f1eeb9317d85ea91.png";

function InterestTitle() {
  const { t } = useTranslation();
  
  return (
    <p className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[40px] text-[var(--text-primary)] w-full">
      <span>{t.interest.title}</span>
      <span className="text-[var(--primary-default)]">{t.interest.titleHighlight}</span>
    </p>
  );
}

function InterestSubtitle() {
  const { t } = useTranslation();
  
  return (
    <p className="font-['Urbanist:Medium',sans-serif] font-medium leading-[1.4] relative shrink-0 text-[var(--text-secondary)] text-[18px] w-full">
      {t.interest.subtitle}
    </p>
  );
}

function ActionButtons() {
  const { t } = useTranslation();
  
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0">
      <button className="bg-[var(--primary-default)] box-border content-stretch flex gap-[8px] items-center justify-center p-[14px] relative rounded-[10px] shrink-0 w-[171px] hover:bg-[var(--primary-hover)] transition-colors cursor-pointer">
        <div className="flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-nowrap text-[var(--text-inverse)] tracking-[0.2px]">
          <p className="leading-[1.6] whitespace-pre">{t.buttons.joinCapirow}</p>
        </div>
      </button>
      
      <button className="box-border content-stretch flex gap-[8px] items-center justify-center p-[14px] relative rounded-[10px] shrink-0 w-[171px] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer">
        <div aria-hidden="true" className="absolute border-[var(--primary-default)] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]" />
        <div className="flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[var(--primary-default)] text-[14px] text-center text-nowrap tracking-[0.2px]">
          <p className="leading-[1.6] whitespace-pre">{t.buttons.learnMore}</p>
        </div>
      </button>
    </div>
  );
}

function Disclaimer() {
  const { t } = useTranslation();
  
  return (
    <p className="font-['Urbanist:Medium',sans-serif] font-medium leading-[1.4] min-w-full relative shrink-0 text-[var(--text-secondary)] text-[0px] text-[16px] tracking-[0.2px] w-[min-content]">
      <span>{t.interest.disclaimer}</span>
      <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid underline cursor-pointer hover:text-[var(--primary-default)]">
        {t.interest.termsAndConditions}
      </span>
    </p>
  );
}

export function InterestSection() {
  return (
    <section className="w-full py-12 lg:py-20 px-4 lg:px-8 bg-[var(--bg-secondary)] transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-[25px]">
            <div className="flex flex-col gap-[9px]">
              <InterestTitle />
              <InterestSubtitle />
            </div>
            <ActionButtons />
            <Disclaimer />
          </div>

          <div className="w-full max-w-[500px] mx-auto lg:mx-0">
            <img 
              alt="Interest rate visualization" 
              className="w-full h-auto object-contain" 
              src={imgEarnInterest1} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
