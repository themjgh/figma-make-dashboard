import { useState } from "react";
import { useTranslation } from "../hooks/useTranslation";
import { useFAQs } from "../hooks/useFAQs";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="box-border border border-[var(--border-default)] rounded-[12px] overflow-hidden bg-[var(--bg-elevated)] transition-colors duration-200">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-[20px] text-left hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer"
      >
        <p className="font-['Urbanist:SemiBold',sans-serif] font-semibold leading-[1.4] text-[16px] text-[var(--text-primary)] pr-[20px]">
          {question}
        </p>
        <div className="flex-shrink-0 w-[24px] h-[24px] flex items-center justify-center text-[var(--primary-default)]">
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-[20px] pb-[20px] pt-[4px]">
              <p className="font-['Urbanist:Regular',sans-serif] font-normal leading-[1.6] text-[15px] text-[var(--text-secondary)]">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const category = activeTab === 'all' ? undefined : activeTab;
  const { data, isLoading } = useFAQs({ category });

  const tabs = [
    { id: 'all', label: t.faq.tabs.all },
    { id: 'general', label: t.faq.tabs.general },
    { id: 'tech', label: t.faq.tabs.tech },
    { id: 'account', label: t.faq.tabs.account },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full py-12 lg:py-20 px-4 lg:px-8 bg-[var(--bg-secondary)] transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col items-center gap-[40px]">
          <p className="font-['Urbanist:Bold',sans-serif] font-bold leading-[1.6] text-[32px] text-[var(--text-primary)] transition-colors duration-200">
            {t.faq.title}
          </p>

          <div className="flex flex-wrap gap-[12px] items-center justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setOpenIndex(null);
                }}
                className={`px-[24px] py-[10px] rounded-[8px] font-['Urbanist:SemiBold',sans-serif] font-semibold text-[14px] tracking-[0.2px] transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[var(--primary-default)] text-white'
                    : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="w-full max-w-[900px] flex flex-col gap-[16px]">
            {isLoading && (
              <p className="font-['Urbanist:Medium',sans-serif] text-[var(--text-secondary)] text-center py-[40px]">
                Loading FAQs...
              </p>
            )}
            
            {data && data.faqs.map((faq, index) => (
              <FAQItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
