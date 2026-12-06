import React from 'react';
import {
  ShoppingBag,
  Download,
  MousePointerClick,
  Printer,
  Check,
} from 'lucide-react';
import {
  AGE_STAGE_CARDS,
  HOW_IT_WORKS,
  WHY_PARENTS_LOVE_IT,
} from '../data/bundleContent';

const STEP_ICONS = [ShoppingBag, Download, MousePointerClick, Printer];

export const AgesStepsAndBenefitsSections: React.FC = () => {
  return (
    <>
      {/* SECTION 6: PERFECT FOR AGES 2–7 */}
      <section id="ages" className="bg-[#FAF8F3] pt-[15px] pb-[25px] sm:py-16 border-b border-[#132238]/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
              Perfect for Ages 2–7
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#3A4B63] leading-relaxed">
              Activities suited to early learners at every stage.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {AGE_STAGE_CARDS.map((card, idx) => (
              <div
                key={card.range}
                className={`rounded-2xl border p-5 sm:p-6 text-center sm:text-left ${card.surfaceClass}`}
              >
                <p className="text-xs font-bold text-[#132238] tabular-nums">{card.range}</p>
                <h3 className="mt-1 font-display font-bold text-lg text-[#132238]">
                  {card.title}
                </h3>
                <p
                  className={`mt-2 text-[#3A4B63] leading-relaxed ${
                    idx === 2 ? 'text-[11px] sm:text-sm' : 'text-[13px] sm:text-sm'
                  }`}
                >
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-center text-[11px] sm:text-sm text-[#3A4B63] leading-relaxed max-w-xl mx-auto">
            Every child grows at their own pace. Parents should select activities according to their child’s
            individual learning level.
          </p>
        </div>
      </section>

      {/* SECTION 7: HOW IT WORKS */}
      <section id="how-it-works" className="bg-white pt-[15px] pb-[25px] sm:py-16 border-b border-[#132238]/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
              Getting Started Is Easy!
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              return (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#132238]/10 bg-[#FAF8F3] p-5 text-center sm:text-left"
                >
                  <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-2 sm:gap-3 mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#132238]/10 text-[#132238] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-display font-extrabold text-base sm:text-xl text-[#132238]/35 tabular-nums">
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#132238]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#3A4B63] leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: WHY PARENTS WILL LOVE IT */}
      <section className="bg-[#FAF8F3] pt-12 pb-[25px] sm:py-16 border-b border-[#132238]/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
              Why Parents Will Love It
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_PARENTS_LOVE_IT.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white rounded-2xl border border-[#132238]/10 p-5 flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-3"
              >
                <span className="mt-0.5 w-7 h-7 sm:w-6 sm:h-6 rounded-lg bg-[#E7F5EE] text-[#1F7A5A] flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-base text-[#132238]">{benefit.title}</h3>
                  <p className="mt-1 text-[13px] sm:text-sm text-[#3A4B63] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
