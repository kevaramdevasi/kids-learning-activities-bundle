import React from 'react';
import { PRODUCT_CONFIG } from '../config/productConfig';

interface AnnouncementAndNavProps {
  onPrimaryAction: (source: string) => void;
  onNavigateHome?: (sectionId?: string) => void;
  isThankYouPage?: boolean;
}

export const AnnouncementAndNav: React.FC<AnnouncementAndNavProps> = ({
  onPrimaryAction,
  onNavigateHome,
  isThankYouPage = false,
}) => {
  return (
    <div className="w-full">
      {/* SECTION 1: TOP PROGRESS & OFFER BANNER */}
      <div className="bg-[#0B1420] text-white px-4 py-3.5 text-center border-b border-white/10">
        <div className="max-w-xl mx-auto flex flex-col items-center gap-2">
          <p
            className={`font-display font-bold text-sm sm:text-base leading-snug ${
              isThankYouPage ? 'text-[#6EE7B7]' : 'text-[#FF7A68]'
            }`}
          >
            {isThankYouPage
              ? 'Payment Complete — Thank You for Your Order!'
              : 'Special One Time Offer Available Only on This Page!'}
          </p>

          {/* Funnel Progress Bar */}
          <div
            role="progressbar"
            aria-valuenow={isThankYouPage ? 100 : 68}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={
              isThankYouPage ? 'Order Confirmed - Step 3 of 3' : 'Order Processing - Step 2 of 3'
            }
            className="w-full max-w-sm h-7 rounded-full bg-white border border-white/25 overflow-hidden shadow-inner flex items-center"
          >
            <div
              className={`h-full flex items-center justify-center px-3 ${
                isThankYouPage
                  ? 'w-full bg-[#1F7A5A] rounded-full'
                  : 'w-[78%] sm:w-[68%] bg-striped-progress rounded-l-full'
              }`}
            >
              <span className="text-[11px] sm:text-xs font-bold text-white whitespace-nowrap tracking-tight">
                {isThankYouPage
                  ? 'Order Confirmed - Step 3 of 3 (Complete)'
                  : 'Order Processing - Step 2 of 3'}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#CBD5E1] leading-snug">
            {isThankYouPage
              ? 'Your 15,000+ Printable Activity Bundle & PLR/MRR Access Steps Are Below'
              : 'Your Chance to Get This Complete 15,000+ Activity Bundle with 0 Recurring Fees'}
          </p>
        </div>
      </div>

      {/* Compact 3-zone Top Navigation Bar */}
      <header className="bg-white border-b border-[#132238]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome('top');
              }
            }}
            className="font-display text-sm sm:text-lg font-bold tracking-tight text-[#132238] whitespace-nowrap shrink-0"
          >
            {PRODUCT_CONFIG.brandName}
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3A4B63]"
          >
            <a
              href="#whats-inside"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome('whats-inside');
                }
              }}
              className="hover:text-[#132238] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              What's Inside
            </a>
            <a
              href="#previews"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome('previews');
                }
              }}
              className="hover:text-[#132238] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Previews
            </a>
            <a
              href="#ages"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome('ages');
                }
              }}
              className="hover:text-[#132238] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Ages 2–7
            </a>
            <a
              href="#offer"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome('offer');
                }
              }}
              className="hover:text-[#132238] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Offer
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome('faq');
                }
              }}
              className="hover:text-[#132238] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            {isThankYouPage && onNavigateHome ? (
              <button
                type="button"
                onClick={() => onNavigateHome('top')}
                className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#132238] hover:bg-[#1E3354] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Back to Home
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onPrimaryAction('top_nav')}
                className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get Access
              </button>
            )}
          </div>
        </div>
      </header>
    </div>
  );
};
