import React from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { GENERATED_IMAGES, PRODUCT_CONFIG } from '../config/productConfig';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onPrimaryAction: (source: string) => void;
}

const HERO_BENEFITS = [
  '15,000+ Printable Pages',
  'Instant Digital Download',
  'Activities for Ages 2–7',
  'Home & Classroom Friendly',
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onPrimaryAction }) => {
  const hasPrice = PRODUCT_CONFIG.sellingPrice.trim().length > 0;
  const hasOriginalPrice = PRODUCT_CONFIG.originalPrice.trim().length > 0;

  return (
    <section id="top" className="bg-[#FAF8F3] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:py-16 border-b border-[#132238]/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold text-[#1E5B88] mb-2.5">
              Digital Printable Collection · Ages 2–7
            </p>

            <h1 className="font-display font-extrabold text-[#132238] tracking-tight leading-[1.12] text-[clamp(1.75rem,4.4vw,3.15rem)]">
              Make Learning Fun for Your Little One with 15,000+ Printable Activities!
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#3A4B63] leading-relaxed">
              Explore thousands of educational worksheets, puzzles, coloring pages, tracing activities, and
              learning games for children aged 2–7.
            </p>

            {/* 4 Key Benefits */}
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
              {HERO_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2.5 text-sm font-semibold text-[#132238]">
                  <span className="w-5 h-5 rounded-md bg-[#E7F5EE] text-[#1F7A5A] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Offer Price Strip + Primary CTA */}
            <div className="mt-6">
              {hasPrice && (
                <div className="mb-3.5 inline-flex flex-wrap items-baseline gap-2.5 rounded-xl bg-white border border-[#132238]/12 px-4 py-2.5 shadow-2xs">
                  <span className="text-xs font-semibold text-[#3A4B63]">Today’s Offer Price:</span>
                  {hasOriginalPrice && (
                    <span className="text-sm font-semibold text-[#3A4B63]/80 line-through tabular-nums">
                      {PRODUCT_CONFIG.originalPrice}
                    </span>
                  )}
                  <span className="font-display font-extrabold text-2xl text-[#D94B38] tabular-nums">
                    {PRODUCT_CONFIG.sellingPrice}
                  </span>
                  {hasOriginalPrice && (
                    <span className="text-xs font-bold text-[#15803D] bg-[#ECFDF5] border border-[#BBF7D0] px-2 py-0.5 rounded-md">
                      Save ₹151 (51% OFF)
                    </span>
                  )}
                </div>
              )}

              <div>
                <button
                  type="button"
                  onClick={() => onPrimaryAction('hero_primary_cta')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-xl shadow-sm transition-colors text-center cursor-pointer"
                >
                  <span>
                    {hasPrice ? `GET INSTANT ACCESS NOW — ${PRODUCT_CONFIG.sellingPrice}` : 'GET INSTANT ACCESS NOW'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Visible Trust Strip + Compact Guarantee Notice */}
            <div className="mt-4 flex flex-col gap-2">
              <p className="text-xs sm:text-sm font-medium text-[#3A4B63] leading-relaxed">
                Instant Digital Download | No Physical Shipping |{' '}
                <span className="font-bold text-[#132238]">7-Day Money-Back Guarantee</span>
              </p>

              <div className="inline-flex items-center gap-2 self-start rounded-lg bg-[#E7F5EE] border border-[#BEE2CF] px-3 py-1.5 text-xs font-semibold text-[#1F7A5A]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Protected by a 7-Day Money-Back Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Product Mockup Column */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white border border-[#132238]/10 p-3 sm:p-4 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAF4FB]">
                <ResilientImage
                  src={GENERATED_IMAGES.heroMockup}
                  alt="Kids Learning Activities Super Bundle shown on a digital tablet alongside printed alphabet tracing, number counting, animal maze, and shape matching sheets"
                  className="w-full h-full object-cover"
                  fallbackTitle="Kids Learning Activities Super Bundle"
                  fallbackSubtitle="15,000+ Printable Worksheets & Games"
                />
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#132238]/8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#3A4B63]">
                <span className="font-semibold text-[#132238]">Ready-to-Print Digital Bundle</span>
                <span className="tabular-nums">15,000+ Pages · Instant Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
