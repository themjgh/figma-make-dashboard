import { useState } from "react";
import { useTranslation } from "../hooks/useTranslation";
import { useTraders, useCopyTrader } from "../hooks/useTraders";
import { TraderCard } from "./TraderCard";
import svgPaths from "../imports/svg-k63amx7z1f";
import { toast } from "sonner@2.0.3";

function NavigationButton({ direction, onClick }: { direction: 'left' | 'right', onClick: () => void }) {
  const isLeft = direction === 'left';
  const pathData = isLeft ? svgPaths.p14261f80 : svgPaths.p39b3d180;
  const strokeColor = isLeft ? "#757575" : "white";
  const bgClass = isLeft ? "" : "bg-[#366bea]";

  return (
    <button 
      onClick={onClick}
      className={`box-border content-stretch flex gap-[10px] items-center p-[6px] relative rounded-[8px] shrink-0 hover:opacity-80 transition-opacity cursor-pointer ${bgClass}`}
    >
      {isLeft && <div aria-hidden="true" className="absolute border border-[#757575] border-solid inset-0 pointer-events-none rounded-[8px]" />}
      <div className="relative shrink-0 size-[20px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <path d={pathData} stroke={`var(--stroke-0, ${strokeColor})`} strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </svg>
      </div>
    </button>
  );
}

interface TopTradersSectionProps {
  onGetStartedClick?: () => void;
}

export function TopTradersSection({ onGetStartedClick }: TopTradersSectionProps) {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useTraders({ page, limit: 6 });
  const copyTraderMutation = useCopyTrader();

  const handleCopyTrader = (traderId: string) => {
    copyTraderMutation.mutate(
      { traderId, amount: 1000 },
      {
        onSuccess: () => {
          toast.success('Successfully started copying trader!');
        },
        onError: () => {
          toast.error('Failed to copy trader. Please try again.');
        },
      }
    );
  };

  const handlePrevious = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const handleNext = () => {
    if (data && page < data.totalPages) {
      setPage(page + 1);
    }
  };

  return (
    <section id="top-traders" className="w-full py-12 lg:py-20 px-4 lg:px-8">
      <div className="max-w-[1440px] mx-auto bg-[var(--bg-secondary)] rounded-[32px] p-8 lg:p-12 border border-[var(--border-divider)] transition-colors duration-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 flex flex-col gap-[17px]">
            <p className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] text-[var(--text-primary)] text-[40px] transition-colors duration-200">
              {t.topTraders.title}
            </p>
            <p className="font-['Urbanist:Medium',sans-serif] font-medium leading-[1.4] text-[var(--text-secondary)] text-[18px] transition-colors duration-200">
              {t.topTraders.subtitle}
            </p>
            <button 
              onClick={onGetStartedClick}
              className="bg-[#366bea] box-border content-stretch flex gap-[8px] items-center justify-center p-[14px] rounded-[10px] w-[169px] hover:bg-[#2856d6] transition-colors cursor-pointer"
            >
              <div className="flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] text-[14px] text-center text-nowrap text-white tracking-[0.2px]">
                <p className="leading-[1.6] whitespace-pre">{t.buttons.getStartedFree}</p>
              </div>
            </button>
          </div>

          <div className="lg:col-span-9">
            <div className="flex gap-[14px] overflow-x-auto pb-4">
              {isLoading && (
                <div className="w-full flex items-center justify-center py-8">
                  <p className="font-['Urbanist:Medium',sans-serif] text-[#626262]">Loading traders...</p>
                </div>
              )}
              
              {error && (
                <div className="w-full flex items-center justify-center py-8">
                  <p className="font-['Urbanist:Medium',sans-serif] text-red-500">Failed to load traders</p>
                </div>
              )}

              {data && data.traders.map((trader) => (
                <TraderCard key={trader.id} trader={trader} onCopy={handleCopyTrader} />
              ))}
            </div>

            <div className="flex items-center justify-between mt-6">
              <button className="bg-[#366bea] box-border content-stretch flex gap-[8px] items-center justify-center px-[14px] py-[12px] rounded-[10px] w-[169px] hover:bg-[#2856d6] transition-colors cursor-pointer">
                <div className="flex flex-col font-['Urbanist:Bold',sans-serif] font-bold justify-center leading-[0] text-[10px] text-center text-nowrap text-white tracking-[0.2px]">
                  <p className="leading-[1.6] whitespace-pre">{t.buttons.seeAllTraders}</p>
                </div>
              </button>

              <div className="flex gap-[9px] items-center">
                <NavigationButton direction="left" onClick={handlePrevious} />
                <NavigationButton direction="right" onClick={handleNext} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
