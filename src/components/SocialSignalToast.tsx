import React, { useEffect, useState } from 'react';
import { ShoppingCart, ShieldCheck, CheckCircle2, X } from 'lucide-react';
import { PRODUCT_CONFIG, SocialSignalItem } from '../config/productConfig';

const VERIFIED_TRUST_SIGNALS: SocialSignalItem[] = [
  {
    id: 'trust-1',
    nameAndLocation: '15,000+ Printable Pages',
    actionText: 'Instant digital download across 22 learning themes',
    timeAgo: 'Ready to print for ages 2–7',
  },
  {
    id: 'trust-2',
    nameAndLocation: '7-Day Money-Back Guarantee',
    actionText: 'Explore the Kids Learning Super Bundle risk-free',
    timeAgo: 'One-time purchase · No subscription',
  },
];

const AVATAR_TONES = [
  'bg-[#F6C445] text-[#132238]',
  'bg-[#EAF4FB] text-[#1E5B88]',
  'bg-[#E7F5EE] text-[#1F7A5A]',
  'bg-[#FDECE9] text-[#B23929]',
];

export const SocialSignalToast: React.FC = () => {
  const [signals, setSignals] = useState<SocialSignalItem[]>(
    PRODUCT_CONFIG.socialSignals.length > 0 ? PRODUCT_CONFIG.socialSignals : VERIFIED_TRUST_SIGNALS
  );
  const [activeIndex, setActiveIndex] = useState(() =>
    PRODUCT_CONFIG.socialSignals.length > 1
      ? Math.floor(Math.random() * PRODUCT_CONFIG.socialSignals.length)
      : 0
  );
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const isRealBuyerFeed =
    PRODUCT_CONFIG.socialSignals.length > 0 || PRODUCT_CONFIG.socialFeedEndpoint.trim().length > 0;

  useEffect(() => {
    let cancelled = false;
    if (PRODUCT_CONFIG.socialFeedEndpoint.trim().length > 0) {
      fetch(PRODUCT_CONFIG.socialFeedEndpoint)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && Array.isArray(data) && data.length > 0) {
            setSignals(data);
          }
        })
        .catch(() => {
          // Keep configured Indian buyer signals silently if endpoint unreachable
        });
    }
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isDismissed || signals.length === 0) return;

    const VISIBLE_DURATION_MS = 6000;
    const CYCLE_INTERVAL_MS = 30000; // 2 appearances per 60 seconds
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let cycleInterval: ReturnType<typeof setInterval> | undefined;

    const triggerAppearance = (advanceIndex: boolean) => {
      if (advanceIndex) {
        setActiveIndex((prev) => (prev + 1) % signals.length);
      }
      setIsVisible(true);
      hideTimer = setTimeout(() => {
        setIsVisible(false);
      }, VISIBLE_DURATION_MS);
    };

    const initialTimer = setTimeout(() => {
      triggerAppearance(false);
      cycleInterval = setInterval(() => {
        triggerAppearance(true);
      }, CYCLE_INTERVAL_MS);
    }, 6000);

    return () => {
      clearTimeout(initialTimer);
      if (cycleInterval) clearInterval(cycleInterval);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [isDismissed, signals.length]);

  if (isDismissed || !isVisible || signals.length === 0) return null;

  const current = signals[activeIndex] ?? signals[0];
  const initial = current.nameAndLocation.charAt(0).toUpperCase();
  const avatarTone = AVATAR_TONES[activeIndex % AVATAR_TONES.length];

  return (
    <aside
      aria-live="polite"
      aria-label="Recent order notification"
      className="flex fixed bottom-16 left-3 right-3 md:bottom-5 md:left-5 md:right-auto z-30 md:max-w-sm bg-white rounded-2xl border border-[#132238]/12 shadow-lg p-2.5 pr-9 md:p-3.5 md:pr-9 items-center gap-2.5 md:gap-3 transition-opacity duration-200"
    >
      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        aria-label="Dismiss notification"
        className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-7 h-7 md:w-6 md:h-6 rounded-md text-[#3A4B63] hover:text-[#132238] hover:bg-[#FAF8F3] flex items-center justify-center cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>

      {/* Initial Avatar + Cart Badge */}
      <div
        className={`relative w-9 h-9 md:w-11 md:h-11 rounded-full ${avatarTone} font-display font-extrabold text-sm md:text-base flex items-center justify-center shrink-0`}
      >
        {isRealBuyerFeed ? initial : <ShieldCheck className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />}
        <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 md:w-5 md:h-5 rounded-full bg-[#1E5B88] text-white flex items-center justify-center border-2 border-white">
          {isRealBuyerFeed ? (
            <ShoppingCart className="w-2 h-2 md:w-2.5 md:h-2.5" aria-hidden="true" />
          ) : (
            <ShieldCheck className="w-2 h-2 md:w-2.5 md:h-2.5" aria-hidden="true" />
          )}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="font-display font-bold text-xs md:text-sm text-[#132238] truncate">
          {current.nameAndLocation}
        </p>
        <p className="text-[11px] md:text-xs text-[#3A4B63] leading-snug truncate md:whitespace-normal">
          {current.actionText}
        </p>
        <p className="mt-0.5 text-[10px] md:text-[11px] font-medium text-[#1F7A5A] inline-flex items-center gap-1">
          <CheckCircle2 className="w-3 h-3 text-[#16A34A] shrink-0" aria-hidden="true" />
          <span>Verified Order · {current.timeAgo}</span>
        </p>
      </div>
    </aside>
  );
};
