import React from 'react';
import { PRODUCT_CONFIG } from '../config/productConfig';

export type LegalDocKey = 'terms' | 'privacy' | 'refund' | 'license';

interface FinalCtaAndFooterProps {
  onPurchaseClick: (source: string) => void;
  onOpenLegalModal: (doc: LegalDocKey) => void;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onPurchaseClick,
  onOpenLegalModal,
}) => {
  const year = new Date().getFullYear();

  return (
    <>
      {/* MINIMAL FOOTER */}
      <footer className="bg-white border-t border-[#132238]/10 pt-10 pb-22 md:pb-10 text-[#3A4B63]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 border-b border-[#132238]/10">
            <div>
              <p className="font-display font-bold text-base text-[#132238]">
                {PRODUCT_CONFIG.productName}
              </p>
              <p className="mt-2 text-xs sm:text-sm">
                Contact: <span className="font-medium text-[#132238]">{PRODUCT_CONFIG.contactEmail}</span>
              </p>
              <p className="mt-1 text-xs">{PRODUCT_CONFIG.supportHours}</p>
            </div>

            <nav aria-label="Footer policies" className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => onOpenLegalModal('privacy')}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('terms')}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                Terms & Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('refund')}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                Refund Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('license')}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                PLR/MRR License Information
              </button>
            </nav>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#3A4B63]">
            <p>
              © {year} {PRODUCT_CONFIG.copyrightHolder}. All rights reserved.
            </p>
            <p>Digital download only · No physical shipping</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA Bar (compact 56px, well within 15% cap, clears content via footer pb-22) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-sm border-t border-[#132238]/12 px-3 flex items-center justify-between gap-2 shadow-lg">
        <div className="min-w-0">
          <p className="font-display font-bold text-xs text-[#132238] truncate">
            15,000+ Printable Pages
          </p>
          <p className="text-[11px] font-medium text-[#1F7A5A] truncate tabular-nums">
            {PRODUCT_CONFIG.sellingPrice.trim() ? (
              <>
                {PRODUCT_CONFIG.originalPrice.trim() && (
                  <span className="line-through text-[#3A4B63]/80 mr-1">
                    {PRODUCT_CONFIG.originalPrice}
                  </span>
                )}
                <span className="font-extrabold text-[#D94B38]">{PRODUCT_CONFIG.sellingPrice}</span>
                <span> · 7-Day Guarantee</span>
              </>
            ) : (
              '7-Day Money-Back Guarantee'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onPurchaseClick('mobile_sticky_cta')}
          className="px-3.5 py-2 text-xs font-bold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
        >
          {PRODUCT_CONFIG.sellingPrice.trim() ? `GET ACCESS · ${PRODUCT_CONFIG.sellingPrice}` : 'GET ACCESS'}
        </button>
      </div>
    </>
  );
};
