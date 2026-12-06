import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { STREAMLINED_FAQS } from '../data/bundleContent';
import { trackConversionEvent } from '../utils/analytics';

export const FaqSection: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => {
      const exists = prev.includes(index);
      if (!exists) {
        trackConversionEvent('expand_faq', { label: STREAMLINED_FAQS[index].question });
      }
      return exists ? prev.filter((i) => i !== index) : [...prev, index];
    });
  };

  return (
    <section id="faq" className="bg-[#FAF8F3] pt-[10px] pb-[20px] sm:py-16 border-b border-[#132238]/8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-[#132238]/10 divide-y divide-[#132238]/10 px-4 sm:px-6">
          {STREAMLINED_FAQS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            const buttonId = `faq-btn-${idx}`;
            const panelId = `faq-panel-${idx}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full min-h-[52px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display font-semibold text-sm sm:text-base text-[#132238] group-hover:text-[#D94B38] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#3A4B63] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#132238]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-4 pr-6 text-sm text-[#3A4B63] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
