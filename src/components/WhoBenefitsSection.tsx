import { useTranslation } from "../hooks/useTranslation";
import imgDesktop1 from "figma:asset/ff9d546f9baa122cef8196a663884e4e718b1d08.png";

interface BenefitCardProps {
  number: string;
  title: string;
  description: string;
}

function BenefitCard({ number, title, description }: BenefitCardProps) {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 w-[420px]">
      <div className="content-stretch flex flex-col gap-[4px] items-center relative shrink-0 text-center w-full">
        <div className="bg-[var(--primary-default)] rounded-full w-[60px] h-[60px] flex items-center justify-center mb-[12px] transition-colors duration-200">
          <p className="font-['Urbanist:Bold',sans-serif] font-bold text-[28px] text-white leading-[1]">
            {number}
          </p>
        </div>
        <p className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6] relative shrink-0 text-[24px] text-[var(--text-primary)] transition-colors duration-200">
          {title}
        </p>
        <p className="font-['Urbanist:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[16px] text-[var(--text-secondary)] transition-colors duration-200 px-[20px]">
          {description}
        </p>
      </div>
    </div>
  );
}

export function WhoBenefitsSection() {
  const { t } = useTranslation();

  return (
    <section id="who-benefits" className="w-full py-12 lg:py-20 px-4 lg:px-8 bg-[var(--bg-secondary)] transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-[18px] items-center text-center mb-12">
          <p className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6] text-[32px] text-[var(--text-primary)] transition-colors duration-200">
            {t.whoBenefits.title}
          </p>
          <p className="font-['Urbanist:Medium',sans-serif] font-medium leading-[1.4] text-[18px] text-[var(--text-primary)] transition-colors duration-200">
            {t.whoBenefits.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-[60px] mb-12">
          <BenefitCard
            number={t.whoBenefits.benefit1.number}
            title={t.whoBenefits.benefit1.title}
            description={t.whoBenefits.benefit1.description}
          />
          <BenefitCard
            number={t.whoBenefits.benefit2.number}
            title={t.whoBenefits.benefit2.title}
            description={t.whoBenefits.benefit2.description}
          />
          <BenefitCard
            number={t.whoBenefits.benefit3.number}
            title={t.whoBenefits.benefit3.title}
            description={t.whoBenefits.benefit3.description}
          />
        </div>

        <div className="w-full max-w-[600px] mx-auto">
          <img 
            alt="Platform interface" 
            className="w-full h-auto object-contain" 
            src={imgDesktop1} 
          />
        </div>
      </div>
    </section>
  );
}
