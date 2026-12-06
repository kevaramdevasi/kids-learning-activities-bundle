import React, { useEffect, useState } from 'react';
import { AlertTriangle, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { PRODUCT_CONFIG } from '../config/productConfig';

interface FairWarningSectionProps {
  onPurchaseClick: (source: string) => void;
}

const TEN_MINUTES_MS = 10 * 60 * 1000;
const STORAGE_KEY = 'klb_fair_warning_end_ts';

function getInitialRemainingSeconds(): number {
  if (typeof window === 'undefined') return 600;
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    const now = Date.now();
    if (saved) {
      const endTs = Number(saved);
      if (!Number.isNaN(endTs) && endTs > now) {
        return Math.ceil((endTs - now) / 1000);
      }
      if (!Number.isNaN(endTs) && endTs <= now) {
        return 0;
      }
    }
    const newEnd = now + TEN_MINUTES_MS;
    sessionStorage.setItem(STORAGE_KEY, String(newEnd));
    return 600;
  } catch {
    return 600;
  }
}

export const FairWarningSection: React.FC<FairWarningSectionProps> = ({ onPurchaseClick }) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(getInitialRemainingSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft > 0]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section id="fair-warning" className="bg-white pt-[20px] pb-[20px] sm:py-16 border-b border-[#132238]/8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header Warning Callout */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg border border-[#D94B38]/40 bg-[#FDF0ED] text-[#B23929] text-xs font-bold tracking-wide">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>FAIR WARNING</span>
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </div>

          <h2 className="mt-4 font-display font-extrabold text-[#132238] text-[1.6rem] sm:text-3xl lg:text-4xl leading-[1.18]">
            Time Is Running Out.
          </h2>

          <p className="mt-3 text-base sm:text-lg font-semibold text-[#132238] leading-relaxed max-w-2xl mx-auto">
            So,{' '}
            <button
              type="button"
              onClick={() => onPurchaseClick('fair_warning_inline')}
              className="inline-block px-2.5 py-0.5 rounded-md bg-[#D94B38] hover:bg-[#C03D2B] text-white font-bold transition-colors cursor-pointer"
            >
              Hit The Buy Button
            </button>{' '}
            &amp; Get the 15,000+ Kids Learning Bundle Now for{' '}
            {PRODUCT_CONFIG.originalPrice.trim() && (
              <span className="line-through text-[#3A4B63] tabular-nums mr-1.5">
                {PRODUCT_CONFIG.originalPrice}
              </span>
            )}
            <span className="text-[#D94B38] font-extrabold tabular-nums">
              {PRODUCT_CONFIG.sellingPrice.trim() || 'a Low, One-Time Payment'}
            </span>{' '}
            Today
          </p>

          {/* 10-Minute Live Countdown Timer */}
          <div
            aria-label="10-minute session countdown timer"
            className="mt-6 inline-flex items-center gap-3 sm:gap-4 rounded-2xl bg-[#132238] text-white px-5 py-3.5 shadow-sm"
          >
            <Clock className="w-5 h-5 text-[#F6C445] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-2 tabular-nums">
              <div className="text-center">
                <span className="block font-display font-extrabold text-2xl sm:text-3xl leading-none">
                  {minutes}
                </span>
                <span className="text-[10px] font-medium text-white/75 uppercase tracking-wider">Min</span>
              </div>
              <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#F6C445] leading-none pb-3">
                :
              </span>
              <div className="text-center">
                <span className="block font-display font-extrabold text-2xl sm:text-3xl leading-none">
                  {seconds}
                </span>
                <span className="text-[10px] font-medium text-white/75 uppercase tracking-wider">Sec</span>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Column Visual + Direct Response Copy */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="md:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#132238]/12 bg-[#FAF8F3] p-2.5 shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-white">
                <ResilientImage
                  src="/assets/aistudio/image_0efe95ef.png"
                  alt="Time is running out fair warning illustration"
                  className="w-full h-full object-contain"
                  fallbackTitle="Time Is Running Out"
                  fallbackSubtitle="Instant Digital Download"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1 text-xs font-semibold text-[#132238]">
                <span>15,000+ Printable Pages</span>
                <span className="text-[#D94B38] tabular-nums">
                  {minutes}:{seconds}
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-3.5 text-[12px] sm:text-base text-[#3A4B63] leading-relaxed text-center md:text-left">
            <p>
              Don’t keep spending your evenings searching different websites for fresh kids’ worksheets. Get all
              15,000+ printable pages in one organized digital bundle—covering Alphabet, Numbers, Mazes,
              Flashcards, Coloring, Emotions, and much more.
            </p>
            <p>
              With instant digital access, PLR &amp; MRR usage opportunities, and our{' '}
              <strong className="text-[#132238]">7-Day Money-Back Guarantee</strong>, getting started today is
              simple and worry-free.
            </p>
            <p className="font-semibold text-[#132238]">
              Download once. Print anytime. Make learning fun for your little one today—without wasting time or
              money.
            </p>
          </div>
        </div>

        {/* Bottom Gold Action CTA */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => onPurchaseClick('fair_warning_cta')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-extrabold text-[#132238] bg-[#F6C445] hover:bg-[#eab533] rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <span>
              YES! I Want Instant Access for {PRODUCT_CONFIG.sellingPrice.trim() || '15,000+ Activities'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#B23929] text-center">
            <ShieldCheck className="w-4 h-4 text-[#1F7A5A] shrink-0" aria-hidden="true" />
            <span>Instant Digital Download · Protected by Our 7-Day Money-Back Guarantee</span>
          </p>
        </div>
      </div>
    </section>
  );
};
