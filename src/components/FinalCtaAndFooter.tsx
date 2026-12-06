import React from 'react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { LegalDocKey, LEGAL_ROUTE_MAP } from './LegalPolicyPage';

interface FinalCtaAndFooterProps {
  onPurchaseClick: (source: string) => void;
  onOpenLegalPage: (doc: LegalDocKey) => void;
  hideMobileStickyBar?: boolean;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onPurchaseClick,
  onOpenLegalPage,
  hideMobileStickyBar = false,
}) => {
  const year = new Date().getFullYear();

  return (
    <>
      {/* MINIMAL FOOTER + FACEBOOK/META ADS COMPLIANCE DISCLAIMER */}
      <footer
        className={`bg-white border-t border-[#132238]/10 pt-[4px] md:pt-10 md:pb-10 text-[#3A4B63] ${
          hideMobileStickyBar ? 'pb-8' : 'pb-[86px]'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 pb-6 border-b border-[#132238]/10 text-center md:text-left">
            <div>
              <p className="font-display font-bold text-base text-[#132238]">
                {PRODUCT_CONFIG.productName}
              </p>
              <p className="mt-2 text-xs sm:text-sm">
                Contact:{' '}
                <a
                  href={`mailto:${PRODUCT_CONFIG.contactEmail}`}
                  className="font-medium text-[#132238] hover:underline"
                >
                  {PRODUCT_CONFIG.contactEmail}
                </a>
              </p>
              <p className="mt-1 text-xs">{PRODUCT_CONFIG.supportHours}</p>
            </div>

            <nav
              aria-label="Footer policies"
              className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-2 text-xs sm:text-sm"
            >
              <a
                href={LEGAL_ROUTE_MAP.privacy}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalPage('privacy');
                }}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                Privacy Policy
              </a>
              <a
                href={LEGAL_ROUTE_MAP.terms}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalPage('terms');
                }}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                Terms &amp; Conditions
              </a>
              <a
                href={LEGAL_ROUTE_MAP.refund}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalPage('refund');
                }}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                Refund Policy
              </a>
              <a
                href={LEGAL_ROUTE_MAP.license}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalPage('license');
                }}
                className="py-1 hover:text-[#132238] hover:underline underline-offset-4 cursor-pointer"
              >
                PLR/MRR License Information
              </a>
            </nav>
          </div>

          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#3A4B63] text-center sm:text-left">
            <p>
              © {year} {PRODUCT_CONFIG.copyrightHolder}. All rights reserved.
            </p>
            <p>Digital download only · No physical shipping · Secure checkout via Razorpay</p>
          </div>

          {/* Meta / Facebook Ads Policy Compliance Disclaimers */}
          <div className="mt-5 pt-4 border-t border-[#132238]/8 text-center text-[11px] leading-relaxed text-[#3A4B63]/85 space-y-2 max-w-4xl mx-auto">
            <p>
              <strong>Meta / Facebook Disclaimer:</strong> This site is not a part of the Facebook™ website or
              Meta Platforms, Inc. Additionally, this site is NOT endorsed by Facebook™ or Meta in any way.
              FACEBOOK™ is a trademark of Meta Platforms, Inc.
            </p>
            <p>
              <strong>Educational &amp; Earnings Disclaimer:</strong> All printable worksheets, coloring pages, and
              learning activities are provided as educational practice materials for parents, teachers, and
              homeschoolers; individual child progress varies. Any PLR/MRR commercial usage rights included with
              eligible files are governed strictly by the included license terms and carry no income, sales, or
              profit guarantees. Results depend on your own effort and compliance.
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom CTA Bar (compact 56px, well within 15% cap, clears content via footer pb-22) */}
      {!hideMobileStickyBar && (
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
      )}
    </>
  );
};
