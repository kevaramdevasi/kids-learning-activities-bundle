import React from 'react';
import { ArrowRight, Check, Gift, Sparkles, Clock } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';

interface BonusSectionProps {
  onPurchaseClick: (source: string) => void;
}

const BUSINESS_BONUS_ITEMS = [
  'Ultimate Instagram Playbook',
  'Instagram Growth and Sales Blueprint',
  '105 Faceless Instagram Quotes Engagement',
  '100 Instagram Stories Design Your Life',
  'Digital Product Mock Up Listing Templates',
  'Canva Tutorial Youtube',
  'Free Canva Guide',
  'Canva Beginner Guide',
];

export const BonusSection: React.FC<BonusSectionProps> = ({ onPurchaseClick }) => {
  return (
    <section
      id="bonuses"
      aria-labelledby="bonus-section-heading"
      className="bg-[#132238] text-white py-10 sm:py-16 border-b border-[#F6C445]/25"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold text-[#F6C445] tracking-wide">
            Kids Learning Bundle · Special Today-Only Extras
          </p>

          <h2
            id="bonus-section-heading"
            className="mt-2 font-display font-extrabold text-[1.55rem] sm:text-4xl text-white leading-[1.18]"
          >
            But Wait - You Also Get These{' '}
            <span className="text-[#F6C445]">FREE Bonuses</span> Today
          </h2>

          <p className="mt-3 text-xs sm:text-base text-[#E2E8F0] leading-relaxed max-w-2xl mx-auto">
            Along with your 15,000+ printable activities for ages 2–7, unlock helpful creator resources and a
            special review gift included with your order.
          </p>
        </div>

        {/* 2 Premium Bonus Boxes (Yellow + Dark Blue Theme) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* BONUS 1 — FREE BUSINESS BONUS PACK */}
          <article className="bg-white text-[#132238] rounded-2xl border-2 border-[#F6C445] overflow-hidden shadow-md flex flex-col justify-between">
            <div>
              <div className="bg-[#F6C445] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#132238]/85">
                    Bonus 01 · Instant Access With Bundle
                  </p>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#132238] leading-snug">
                    FREE Business Bonus Pack
                  </h3>
                </div>
                <Sparkles className="w-6 h-6 text-[#132238] shrink-0" aria-hidden="true" />
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-semibold text-[#1E5B88] leading-relaxed pb-4 border-b border-[#132238]/10">
                  Perfect for parents who also want to start selling digital products, and for creators who
                  want to grow on Instagram.
                </p>

                <ol className="mt-4 space-y-2.5">
                  {BUSINESS_BONUS_ITEMS.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#132238] leading-snug"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-[#132238] text-[#F6C445] text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-3.5 bg-[#FAF8F3] border-t border-[#132238]/10 flex items-center justify-between gap-2 text-xs font-bold text-[#1F7A5A]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Included Instantly Inside Your Order</span>
              </span>
              <span className="text-[#132238] tabular-nums">FREE Today</span>
            </div>
          </article>

          {/* BONUS 2 — REVIEW GIFT (Conditional) */}
          <article className="bg-white text-[#132238] rounded-2xl border-2 border-[#F6C445] overflow-hidden shadow-md flex flex-col justify-between">
            <div>
              <div className="bg-[#0B1420] px-5 sm:px-6 py-4 border-b-2 border-[#F6C445] flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#F6C445]">
                    Bonus 02 · Conditional Review Gift
                  </p>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-white leading-snug">
                    5 Busy Books + Colouring Collection
                  </h3>
                </div>
                <Gift className="w-6 h-6 text-[#F6C445] shrink-0" aria-hidden="true" />
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#132238]/10">
                  <span className="font-display font-extrabold text-xl sm:text-2xl text-[#132238] tabular-nums">
                    Worth $50
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#B23929]">
                    Unlocks After Leaving a Review
                  </span>
                </div>

                <p className="text-sm text-[#3A4B63] leading-relaxed">
                  Available exclusively as a special thank-you gift <strong className="text-[#132238]">after leaving a review</strong> and{' '}
                  <strong className="text-[#132238]">contacting our support team</strong>, as per the original license.
                </p>

                <div className="pt-3 border-t border-[#132238]/10 space-y-2.5">
                  <p className="text-xs font-bold text-[#132238]">
                    How to Claim Your Conditional Gift:
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#3A4B63]">
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#1E5B88] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Purchase and explore your Kids Learning Bundle worksheets.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#1E5B88] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Leave an honest review about your experience with the bundle.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#1E5B88] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Contact support at <span className="font-semibold text-[#132238]">{PRODUCT_CONFIG.contactEmail}</span> to request your 5 Busy Books + Colouring Collection.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="px-5 sm:px-6 py-3.5 bg-[#FFFBEB] border-t border-[#F6C445]/50 flex items-center justify-between gap-2 text-xs font-semibold text-[#132238]">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#B45309] shrink-0" aria-hidden="true" />
                <span>Conditional Gift · Not Instant for Everyone</span>
              </span>
              <span className="font-bold text-[#132238] tabular-nums">$50 Value</span>
            </div>
          </article>
        </div>

        {/* Price Anchor & Primary CTA */}
        <div className="mt-8 sm:mt-10 rounded-2xl bg-[#0B1420] border border-[#F6C445]/50 p-5 sm:p-7 text-center max-w-3xl mx-auto">
          <p className="font-display font-bold text-base sm:text-xl text-[#F6C445] tabular-nums">
            Total Bonus Value $50+ FREE with today’s {PRODUCT_CONFIG.sellingPrice || '₹148'} offer
          </p>

          <p className="mt-1.5 text-xs sm:text-sm text-[#CBD5E1]">
            Get all 15,000+ printable pages + Business Bonus Pack instantly, plus eligibility for the $50 review gift.
          </p>

          <div className="mt-5">
            <button
              type="button"
              onClick={() => onPurchaseClick('bonus_section_cta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-display font-extrabold text-[#132238] bg-[#F6C445] hover:bg-[#F3B71B] rounded-xl shadow-md transition-colors cursor-pointer"
            >
              <span>YES! I Want All Bonuses For {PRODUCT_CONFIG.sellingPrice || '₹148'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
