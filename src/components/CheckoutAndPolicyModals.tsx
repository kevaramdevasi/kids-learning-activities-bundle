import React from 'react';
import { X, CheckCircle2, FileText, ShieldCheck, Lock } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { LegalDocKey } from './LegalPolicyPage';
import { RazorpayPaymentButton } from './RazorpayPaymentButton';
import { ResilientImage } from './ResilientImage';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const hasRazorpayButton = PRODUCT_CONFIG.razorpayPaymentButtonId.trim().length > 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 bg-[#132238]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full max-h-[92vh] overflow-y-auto p-5 sm:p-6 border border-[#132238]/15 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#1F7A5A]">Secure Digital Checkout</p>
            <h3 id="checkout-modal-title" className="font-display font-bold text-lg sm:text-xl text-[#132238]">
              {PRODUCT_CONFIG.productName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-lg bg-[#FAF8F3] hover:bg-[#EAF4FB] text-[#132238] flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 p-4 rounded-xl bg-[#FAF8F3] border border-[#132238]/10 space-y-2 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#3A4B63]">Included:</span>
            <span className="font-semibold text-[#132238]">15,000+ Printable Pages</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#3A4B63]">License:</span>
            <span className="font-semibold text-[#132238]">Personal + PLR &amp; MRR</span>
          </div>
          {PRODUCT_CONFIG.sellingPrice.trim().length > 0 && (
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#3A4B63]">Special Offer Price:</span>
              <span className="flex items-center gap-2 tabular-nums">
                {PRODUCT_CONFIG.originalPrice.trim().length > 0 && (
                  <span className="text-xs text-[#3A4B63]/80 line-through">
                    {PRODUCT_CONFIG.originalPrice}
                  </span>
                )}
                <span className="font-extrabold text-base text-[#D94B38]">
                  {PRODUCT_CONFIG.sellingPrice}
                </span>
              </span>
            </div>
          )}
          <div className="pt-2 border-t border-[#132238]/8 text-xs text-[#3A4B63]">
            {PRODUCT_CONFIG.deliveryMethod}
          </div>
        </div>

        {hasRazorpayButton && (
          <div className="mt-4 p-4 rounded-xl bg-[#EAF4FB]/60 border border-[#C8E2F4] text-center">
            <div className="mb-3 overflow-hidden rounded-xl border border-[#132238]/10 bg-white">
              <ResilientImage
                src="/assets/aistudio/Kids_Learning_Activities_Super_Bundle_f5a0dd0a.png"
                alt="Kids Learning Activities Super Bundle – 15,000+ Printable Pages"
                className="w-full h-auto object-contain"
                fallbackTitle="Kids Learning Activities Super Bundle"
                fallbackSubtitle="15,000+ Printable Pages"
              />
            </div>
            <p className="text-xs font-semibold text-[#132238] mb-3 inline-flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#1E5B88]" aria-hidden="true" />
              <span>Pay Securely via Razorpay (UPI, Cards, NetBanking)</span>
            </p>
            <RazorpayPaymentButton paymentButtonId={PRODUCT_CONFIG.razorpayPaymentButtonId} />
          </div>
        )}

        <div className="mt-4 p-3.5 rounded-xl bg-[#E7F5EE] border border-[#BEE2CF] flex items-start gap-2.5 text-xs text-[#132238]">
          <ShieldCheck className="w-4 h-4 text-[#1F7A5A] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Protected by our <strong>7-Day Money-Back Guarantee</strong>. {PRODUCT_CONFIG.refundRequestMethod}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#3A4B63]">
            <CheckCircle2 className="w-4 h-4 text-[#1F7A5A]" aria-hidden="true" />
            Instant Digital Access
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-[#3A4B63] hover:text-[#132238] bg-[#FAF8F3] hover:bg-[#EAF4FB] rounded-lg cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

interface PolicyModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

const LEGAL_COPY: Record<LegalDocKey, { title: string; body: string }> = {
  terms: {
    title: 'Terms & Conditions',
    body: 'This purchase grants access to the Kids Learning Activities Super Bundle digital collection for personal and educational use, plus commercial usage solely for eligible materials as defined in the included PLR/MRR license document.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'We respect your privacy and only use order and contact information to deliver your digital download and respond to customer support or refund inquiries.',
  },
  refund: {
    title: 'Refund Policy (7-Day Money-Back Guarantee)',
    body: PRODUCT_CONFIG.refundPolicySummary,
  },
  license: {
    title: 'PLR / MRR License Information',
    body: PRODUCT_CONFIG.licenseSummary,
  },
};

export const PolicyModal: React.FC<PolicyModalProps> = ({ docKey, onClose }) => {
  if (!docKey) return null;
  const doc = LEGAL_COPY[docKey];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 bg-[#132238]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 border border-[#132238]/15 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#1E5B88]" aria-hidden="true" />
            <h3 id="policy-modal-title" className="font-display font-bold text-lg sm:text-xl text-[#132238]">
              {doc.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy modal"
            className="w-9 h-9 rounded-lg bg-[#FAF8F3] hover:bg-[#EAF4FB] text-[#132238] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-4 text-sm text-[#3A4B63] leading-relaxed">{doc.body}</p>
        <div className="mt-6 text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#132238] hover:bg-[#1E3354] rounded-lg cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
