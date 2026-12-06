import React, { useEffect, useRef } from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';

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
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;

    const ensurePlaying = () => {
      if (!videoEl.paused) return;
      videoEl.muted = true;
      videoEl.play().catch(() => {
        // Ignore browser autoplay restrictions if temporarily blocked
      });
    };

    ensurePlaying();

    const handleVisibility = () => {
      if (!document.hidden) {
        ensurePlaying();
      }
    };

    videoEl.addEventListener('canplay', ensurePlaying);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      videoEl.removeEventListener('canplay', ensurePlaying);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <section id="top" className="bg-[#FAF8F3] pt-7 pb-[10px] sm:pt-12 sm:pb-16 lg:py-16 border-b border-[#132238]/8">
      <div className="max-w-6xl mx-auto pt-0 px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy Column (centered on mobile, left-aligned on desktop) */}
          <div className="lg:col-span-6 pt-0 text-center lg:text-left flex flex-col items-center lg:items-start">
            <p className="text-xs sm:text-sm font-semibold text-[#1E5B88] mb-2">
              Digital Printable Collection · Ages 2–7
            </p>

            <h1 className="font-display font-extrabold text-[#132238] tracking-tight leading-[1.18] text-[1.42rem] sm:text-[1.95rem] lg:text-[2.4rem] max-w-xl mx-auto lg:mx-0">
              Make Learning Fun for Your Little One with{' '}
              <span className="text-[#D94B38]">15,000+ Printable Activities!</span>
            </h1>

            <p className="mt-3.5 text-sm sm:text-base text-[#3A4B63] leading-relaxed max-w-xl mx-auto lg:mx-0">
              Explore thousands of educational worksheets, puzzles, coloring pages, tracing activities, and
              learning games for children aged 2–7.
            </p>

            {/* 4 Key Benefits (2x2 compact grid = 2 lines on mobile & desktop) */}
            <ul className="mt-4 w-full max-w-md lg:max-w-none mx-auto lg:mx-0 grid grid-cols-2 gap-x-2 sm:gap-x-5 gap-y-2 text-left">
              {HERO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center justify-start gap-1.5 sm:gap-2.5 text-[11px] sm:text-sm font-semibold text-[#132238] leading-tight tracking-tight sm:tracking-normal"
                >
                  <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-md bg-[#E7F5EE] text-[#1F7A5A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Offer Price Strip + Primary CTA */}
            <div className="mt-6 w-full flex flex-col items-center lg:items-start">
              {hasPrice && (
                <div className="mb-3.5 inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 rounded-xl bg-white border border-[#132238]/12 px-4 py-2.5 shadow-2xs">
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

              <div className="w-full sm:w-auto">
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
            <div className="mt-4 flex flex-col items-center lg:items-start gap-2.5">
              <p className="text-xs sm:text-sm font-medium text-[#3A4B63] leading-relaxed">
                Instant Digital Download | No Physical Shipping |{' '}
                <span className="font-bold text-[#132238]">7-Day Money-Back Guarantee</span>
              </p>

              <div className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E7F5EE] border border-[#BEE2CF] px-3 py-1.5 text-xs font-semibold text-[#1F7A5A]">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Protected by a 7-Day Money-Back Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Product Showcase Video Column */}
          <div className="lg:col-span-6 w-full max-w-md lg:max-w-none mx-auto">
            <div className="rounded-2xl bg-white border border-[#132238]/10 pt-[5px] px-3 pb-3 sm:p-4 shadow-sm">
              <div className="w-full overflow-hidden rounded-xl bg-[#0B1420]">
                <video
                  ref={videoRef}
                  src="/assets/aistudio/video_2026-12-06_14-48-35_ffa4bbfe.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  preload="auto"
                  onPause={() => {
                    if (!document.hidden) {
                      videoRef.current?.play().catch(() => {});
                    }
                  }}
                  onContextMenu={(e) => e.preventDefault()}
                  aria-label="Kids Learning Activities Super Bundle – 15,000+ Printable Pages video preview"
                  className="w-full h-auto block pointer-events-none select-none"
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
