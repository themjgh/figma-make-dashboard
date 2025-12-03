import { useTranslation } from "../hooks/useTranslation";
import svgPaths from "../imports/svg-k63amx7z1f";

function Badge() {
  return (
    <div className="bg-[#366bea] relative rounded-[100px] shrink-0 size-[6px]">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="size-[6px]" />
      </div>
    </div>
  );
}

function BadgeWrapper() {
  return (
    <div className="bg-[rgba(39,79,213,0.18)] box-border content-stretch flex gap-[10px] items-center p-[4px] relative rounded-[100px] shrink-0">
      <Badge />
    </div>
  );
}

function ArrowIcon() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <g>
            <path d={svgPaths.p18679a80} fill="var(--fill-0, #366BEA)" />
            <path d={svgPaths.p3812c00} stroke="var(--stroke-0, #274FD5)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.18" strokeWidth="2.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

interface FeatureRowProps {
  title: string;
  description: string;
}

function FeatureRow({ title, description }: FeatureRowProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-[62px] items-start lg:items-center w-full">
      <div className="flex gap-[8px] items-center lg:min-w-[300px]">
        <BadgeWrapper />
        <p className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6] text-[18px] text-[var(--text-primary)] transition-colors duration-200">
          {title}
        </p>
      </div>
      <div className="flex gap-[8px] items-start flex-1">
        <ArrowIcon />
        <p className="font-['Urbanist:Regular',sans-serif] font-normal leading-[1.6] text-[18px] text-[var(--text-primary)] transition-colors duration-200 flex-1">
          {description}
        </p>
      </div>
    </div>
  );
}

export function IntelligencePipelineSection() {
  const { t } = useTranslation();

  return (
    <section id="why-choose-us" className="w-full py-12 lg:py-20 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-[18px] items-center text-center mb-12">
          <p className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6] text-[32px] text-[var(--text-primary)] transition-colors duration-200">
            {t.intelligencePipeline.title}
          </p>
          <p className="font-['Urbanist:Medium',sans-serif] font-medium leading-[1.4] text-[18px] max-w-[800px] text-[var(--text-primary)] transition-colors duration-200">
            {t.intelligencePipeline.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-[34px]">
          <FeatureRow
            title={t.features.friendlyExperience.title}
            description={t.features.friendlyExperience.description}
          />
          <FeatureRow
            title={t.features.trustAndSecurity.title}
            description={t.features.trustAndSecurity.description}
          />
          <FeatureRow
            title={t.features.aiPipeline.title}
            description={t.features.aiPipeline.description}
          />
          <FeatureRow
            title={t.features.riskManagement.title}
            description={t.features.riskManagement.description}
          />
          <FeatureRow
            title={t.features.revenueSharing.title}
            description={t.features.revenueSharing.description}
          />
        </div>
      </div>
    </section>
  );
}
