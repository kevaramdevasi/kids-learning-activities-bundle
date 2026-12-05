import React, { useEffect, useState } from 'react';
import { X, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';

interface ExitOfferModalProps {
  onClaimAccess: () => void;
}

export const ExitOfferModal: React.FC<ExitOfferModalProps> = ({ onClaimAccess }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    const sessionKey = 'klb_exit_prompt_shown';

    const handleMouseLeave = (event: MouseEvent) => {
      if (event.clientY > 12) return;
      if (Date.now() - startTime < 12000) return; // Dwell threshold >= 12s (never on arrival)
      try {
        if (sessionStorage.getItem(sessionKey)) return;
        sessionStorage.setItem(sessionKey, '1');
      } catch {
        // Ignore storage restriction
      }
      setIsOpen(true);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!isOpen) return null;

  const hasCoupon =
    PRODUCT_CONFIG.couponCode.trim().length > 0 &&
    PRODUCT_CONFIG.couponOfferText.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
      className="fixed inset-0 z-50 bg-[#132238]/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full overflow-hidden border border-[#132238]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#132238] text-white px-6 py-5 relative">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close reminder"
            className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
          <p className="text-xs font-semibold text-[#F6C445]">Before You Leave</p>
          <h3 id="exit-modal-title" className="mt-1 font-display font-extrabold text-xl sm:text-2xl">
            Explore 15,000+ Printable Activities Risk-Free!
          </h3>
        </div>

        <div className="p-6 text-center">
          {hasCoupon && (
            <div className="mb-4 p-3.5 rounded-xl bg-[#FEF6DF] border border-[#F0DC9B] flex items-center justify-center gap-2 text-sm text-[#132238]">
              <Tag className="w-4 h-4 text-[#8C5B00] shrink-0" aria-hidden="true" />
              <span>
                Use code <strong className="font-bold">{PRODUCT_CONFIG.couponCode}</strong>:{' '}
                {PRODUCT_CONFIG.couponOfferText}
              </span>
            </div>
          )}

          {PRODUCT_CONFIG.sellingPrice.trim().length > 0 && (
            <div className="mb-4 inline-flex items-baseline justify-center gap-2 rounded-xl bg-[#FAF8F3] border border-[#132238]/10 px-4 py-2 tabular-nums">
              <span className="text-xs font-semibold text-[#3A4B63]">Special Offer:</span>
              {PRODUCT_CONFIG.originalPrice.trim().length > 0 && (
                <span className="text-sm text-[#3A4B63]/80 line-through">
                  {PRODUCT_CONFIG.originalPrice}
                </span>
              )}
              <span className="font-display font-extrabold text-2xl text-[#D94B38]">
                {PRODUCT_CONFIG.sellingPrice}
              </span>
            </div>
          )}

          <p className="text-sm text-[#3A4B63] leading-relaxed">
            Get instant digital access to worksheets, tracing pages, flashcards, mazes, and games for ages 2–7,
            plus PLR & MRR commercial rights.
          </p>

          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              onClaimAccess();
            }}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-xl shadow-sm transition-colors cursor-pointer"
          >
            <span>
              {PRODUCT_CONFIG.sellingPrice.trim()
                ? `GET INSTANT ACCESS NOW — ${PRODUCT_CONFIG.sellingPrice}`
                : 'GET INSTANT ACCESS NOW'}
            </span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <div className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#1F7A5A]">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Protected by Our 7-Day Money-Back Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
};
