import { useTranslation } from "../hooks/useTranslation";
import img687A951Ff4D4Fdb740Ae29A5FooterGradientsLeftDefichainWebflowTemplateP10801 from "figma:asset/ffeaca196bdfba2f53101efbccbe95e70f0179e5.png";
import img687A951Fc5721Ec04Ccbc423FooterGradientsCenterDefichainWebflowTemplateP10801 from "figma:asset/2aa9a28fe9b68bcd96187490e0a3764a8ee4f79f.png";
import img687A951Fe300B7Fe3263987BFooterGradientsRightDefichainWebflowTemplate1 from "figma:asset/3b426517d6a2903c4e81956cb64e89f01a360297.png";

export function PremiumSessionSection() {
  const { t } = useTranslation();

  return (
    <section className="w-full py-12 lg:py-20 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="relative bg-gradient-to-br from-[#1a1f3a] via-[#1e2847] to-[#0f1628] rounded-[32px] overflow-hidden min-h-[380px]">
          <img 
            alt="" 
            className="absolute left-0 bottom-0 w-[400px] h-[380px] object-cover opacity-30" 
            src={img687A951Ff4D4Fdb740Ae29A5FooterGradientsLeftDefichainWebflowTemplateP10801} 
          />
          <img 
            alt="" 
            className="absolute left-[calc(50%-200px)] bottom-0 w-[400px] h-[380px] object-cover opacity-30" 
            src={img687A951Fc5721Ec04Ccbc423FooterGradientsCenterDefichainWebflowTemplateP10801} 
          />
          <img 
            alt="" 
            className="absolute right-0 bottom-0 w-[400px] h-[380px] object-cover opacity-30" 
            src={img687A951Fe300B7Fe3263987BFooterGradientsRightDefichainWebflowTemplate1} 
          />

          <div className="relative flex flex-col items-center justify-center px-6 lg:px-[100px] py-[60px] text-center gap-[24px]">
            <p className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.4] text-[28px] text-white max-w-[900px]">
              {t.premiumSession.title}
            </p>
            <p className="font-['Urbanist:Medium',sans-serif] font-medium leading-[1.6] text-[18px] text-[#b0b8d4] max-w-[700px]">
              {t.premiumSession.subtitle}
            </p>
            <button className="bg-[#366bea] box-border content-stretch flex gap-[8px] items-center justify-center px-[24px] py-[16px] rounded-[10px] mt-[12px] hover:bg-[#2856d6] transition-colors cursor-pointer">
              <div className="flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] text-[16px] text-center text-nowrap text-white tracking-[0.2px]">
                <p className="leading-[1.6] whitespace-pre">{t.buttons.joinCapirow}</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
