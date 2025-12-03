import { useTranslation } from "../hooks/useTranslation";
import img685D790D2F73Ae4Cb460831CAvatar04DefichainWebflowTemplate1 from "figma:asset/cfcd633876034b2573d4eecbaee4ecfe7071eb44.png";
import img685D790Dcadb9Cea3C3BcdbcAvatar03DefichainWebflowTemplate1 from "figma:asset/3caaaece1da7373863467af786a160f897a0d9bd.png";
import img685D790D605A13D5Ac7F7A4DAvatar02DefichainWebflowTemplate1 from "figma:asset/a2ec0007eeee82668b39a7c94eb13e7a0267dd72.png";
import img685D790D01Cdc0200642D8CfAvatar01DefichainWebflowTemplate1 from "figma:asset/afe2c73c41538287f13e8f99a72a5e6791e6eabe.png";
import imgImage56 from "figma:asset/f23d63f2a7d73ebcf8e08ddc5de470a40cacf995.png";

function HeroTitle() {
  const { t } = useTranslation();
  
  return (
    <p className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[0] relative shrink-0 text-[0px] text-[40px] text-[var(--text-primary)] w-[467px]">
      <span className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6]">{t.hero.title.grow}</span>
      <span className="leading-[1.4]">{t.hero.title.yourself}</span>
      <span className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6]">{t.hero.title.grow}</span>
      <span className="leading-[1.4]">{t.hero.title.yourCapital}</span>
    </p>
  );
}

function HeroSubtitle() {
  const { t } = useTranslation();
  
  return (
    <p className="font-['Urbanist:Medium',sans-serif] font-medium leading-[1.4] min-w-full relative shrink-0 text-[var(--text-secondary)] text-[18px] w-[min-content]">
      {t.hero.subtitle}
    </p>
  );
}



interface HeroSectionProps {
  onGetStartedClick?: () => void;
}

export function HeroSection({ onGetStartedClick }: HeroSectionProps) {
  const { t } = useTranslation();
  
  return (
    <section className="w-full py-12 lg:py-20 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="flex flex-col gap-[9px]">
            <HeroTitle />
            <HeroSubtitle />
            
            <button 
              onClick={onGetStartedClick}
              className="bg-[var(--primary-default)] box-border content-stretch flex gap-[8px] items-center justify-center p-[14px] rounded-[10px] w-[171px] mt-6 hover:bg-[var(--primary-hover)] transition-colors cursor-pointer">
              <div className="flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-nowrap text-[var(--text-inverse)] tracking-[0.2px]">
                <p className="leading-[1.6] whitespace-pre">{t.buttons.getStartedFree}</p>
              </div>
            </button>

            <div className="flex items-center gap-3 mt-8">
              <div className="flex -space-x-3">
                <div className="pointer-events-none rounded-[1000px] size-[64px] border-2 border-white">
                  <img alt="" className="w-full h-full object-cover rounded-[1000px]" src={img685D790D2F73Ae4Cb460831CAvatar04DefichainWebflowTemplate1} />
                </div>
                <div className="pointer-events-none rounded-[1000px] size-[64px] border-2 border-white">
                  <img alt="" className="w-full h-full object-cover rounded-[1000px]" src={img685D790Dcadb9Cea3C3BcdbcAvatar03DefichainWebflowTemplate1} />
                </div>
                <div className="pointer-events-none rounded-[1000px] size-[64px] border-2 border-white">
                  <img alt="" className="w-full h-full object-cover rounded-[1000px]" src={img685D790D605A13D5Ac7F7A4DAvatar02DefichainWebflowTemplate1} />
                </div>
                <div className="pointer-events-none rounded-[1000px] size-[64px] border-2 border-white">
                  <img alt="" className="w-full h-full object-cover rounded-[1000px]" src={img685D790D01Cdc0200642D8CfAvatar01DefichainWebflowTemplate1} />
                </div>
              </div>
              <p className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.6] text-[var(--text-secondary)] text-[18px] text-nowrap whitespace-pre">
                {t.hero.joinedCount}
              </p>
            </div>
          </div>

          <div className="w-full max-w-[500px] mx-auto lg:mx-0">
            <img 
              alt="Trading dashboard" 
              className="w-full h-auto object-cover rounded-[20px] shadow-lg" 
              src={imgImage56} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
