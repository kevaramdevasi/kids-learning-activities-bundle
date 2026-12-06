import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  FolderOpen,
  HelpCircle,
  Mail,
  Printer,
  Share2,
  ShieldCheck,
} from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { trackConversionEvent, trackPurchaseConversion } from '../utils/analytics';
import { LegalDocKey, LEGAL_ROUTE_MAP } from './LegalPolicyPage';
import { ResilientImage } from './ResilientImage';

export const THANK_YOU_ROUTE = '/58423694128856-thank-you';

export function isThankYouLocation(pathname: string, hash: string): boolean {
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '');
  const normalizedHash = hash.toLowerCase().replace(/^#\/?/, '');
  return (
    normalizedPath === '/58423694128856-thank-you' ||
    normalizedHash === '58423694128856-thank-you'
  );
}

interface ThankYouPageProps {
  onBackHome: () => void;
  onOpenLegalPage: (doc: LegalDocKey) => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({
  onBackHome,
  onOpenLegalPage,
}) => {
  const queryParams = useMemo(() => {
    if (typeof window === 'undefined') {
      return { paymentId: '', orderId: '', email: '' };
    }
    const params = new URLSearchParams(window.location.search);
    return {
      paymentId: params.get('razorpay_payment_id') || params.get('payment_id') || '',
      orderId: params.get('razorpay_order_id') || params.get('order_id') || '',
      email: params.get('email') || '',
    };
  }, []);

  const [customerEmail, setCustomerEmail] = useState(queryParams.email);
  const [paymentRef, setPaymentRef] = useState(queryParams.paymentId);
  const [copiedKey, setCopiedKey] = useState<'support' | 'share' | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({
    inbox: true,
    backup: false,
    print: false,
  });

  const orderDate = useMemo(
    () =>
      new Intl.DateTimeFormat('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date()),
    []
  );

  useEffect(() => {
    trackConversionEvent('view_thank_you_page', {
      source: queryParams.paymentId ? 'razorpay_redirect' : 'direct',
    });
    trackPurchaseConversion(queryParams.paymentId || undefined);

    const metaRobots = document.createElement('meta');
    metaRobots.name = 'robots';
    metaRobots.content = 'noindex, nofollow';
    document.head.appendChild(metaRobots);

    return () => {
      metaRobots.remove();
    };
  }, [queryParams.paymentId]);

  const hasDirectDownload = PRODUCT_CONFIG.downloadUrl.trim().length > 0;

  const toggleSetupStep = (key: string) => {
    setCompletedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const supportBodyText = `Hello Support Team,\n\nI just purchased the ${PRODUCT_CONFIG.productName} (${PRODUCT_CONFIG.sellingPrice || '₹148'}).\nCheckout Email: ${customerEmail.trim() || '[Enter your checkout email]'}\nRazorpay Payment ID: ${paymentRef.trim() || '[Enter Payment ID if available]'}\n\nPlease help me access my digital download link.\n\nThank you!`;

  const supportMailtoHref = `mailto:${PRODUCT_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `Download Access Help – ${PRODUCT_CONFIG.productName}`
  )}&body=${encodeURIComponent(supportBodyText)}`;

  const handleCopyText = async (text: string, key: 'support' | 'share') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    }
  };

  const homeUrl = typeof window !== 'undefined' ? `${window.location.origin}/` : '/';
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Just got the Kids Learning Activities Super Bundle (15,000+ printable worksheets for ages 2–7)! Check it out here: ${homeUrl}`
  )}`;

  return (
    <div className="bg-[#FAF8F3] py-6 sm:py-10 border-b border-[#132238]/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1E5B88] hover:text-[#132238] cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Home Page</span>
          </button>

          <p className="text-xs font-medium text-[#3A4B63] tabular-nums">
            Step 3 of 3 · Order Confirmed
          </p>
        </div>

        {/* Main Confirmation Hero & Order Summary */}
        <section
          aria-labelledby="thank-you-heading"
          className="bg-white rounded-2xl border border-[#132238]/12 p-5 sm:p-8 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Confirmation Details */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1F7A5A]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Payment Successful · Instant Digital Order</span>
                </div>

                <h1
                  id="thank-you-heading"
                  className="mt-3 font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#132238] leading-tight"
                >
                  Thank You! Your Kids Learning Bundle Is Confirmed
                </h1>

                <p className="mt-3 text-sm sm:text-base text-[#3A4B63] leading-relaxed">
                  Welcome! Your order for the <strong>{PRODUCT_CONFIG.productName}</strong> (15,000+ Printable
                  Activities + PLR &amp; MRR Rights) has been recorded. Follow the steps below to open and save
                  your worksheets right away.
                </p>

                {/* Primary Product Access CTA */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {hasDirectDownload ? (
                    <>
                      <a
                        href={PRODUCT_CONFIG.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#1F7A5A] hover:bg-[#176147] rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0"
                      >
                        <FolderOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Access Product (Open PDF)</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href={PRODUCT_CONFIG.downloadUrl}
                        download="Kids-Learning-Activities-Super-Bundle.pdf"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#132238] bg-[#EAF4FB] hover:bg-[#D9ECF9] border border-[#C8E2F4] rounded-xl transition-colors whitespace-nowrap shrink-0"
                      >
                        <Download className="w-4 h-4 text-[#1E5B88] shrink-0" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    </>
                  ) : (
                    <a
                      href="#access-steps"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#1F7A5A] hover:bg-[#176147] rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0"
                    >
                      <FolderOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>View Access &amp; Download Steps</span>
                    </a>
                  )}

                  <a
                    href={LEGAL_ROUTE_MAP.license}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenLegalPage('license');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#132238] bg-[#FAF8F3] hover:bg-[#EAF4FB] border border-[#132238]/12 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileCheck2 className="w-4 h-4 text-[#1E5B88] shrink-0" aria-hidden="true" />
                    <span>Read PLR/MRR License</span>
                  </a>
                </div>
              </div>

              {/* Clean Order Receipt Table */}
              <div className="mt-6 pt-5 border-t border-[#132238]/10">
                <h2 className="font-display font-bold text-sm text-[#132238] mb-3">
                  Order Summary
                </h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm">
                  <div className="flex items-center justify-between sm:block">
                    <dt className="text-[#3A4B63]">Product</dt>
                    <dd className="font-semibold text-[#132238]">15,000+ Activity Super Bundle</dd>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <dt className="text-[#3A4B63]">Amount Paid</dt>
                    <dd className="font-bold text-[#1F7A5A] tabular-nums">
                      {PRODUCT_CONFIG.sellingPrice || '₹148'} INR (One-Time)
                    </dd>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <dt className="text-[#3A4B63]">Included Rights</dt>
                    <dd className="font-semibold text-[#132238]">Personal + PLR &amp; MRR</dd>
                  </div>
                  <div className="flex items-center justify-between sm:block">
                    <dt className="text-[#3A4B63]">Order Date</dt>
                    <dd className="font-semibold text-[#132238] tabular-nums">{orderDate}</dd>
                  </div>
                  {queryParams.paymentId && (
                    <div className="flex items-center justify-between sm:block sm:col-span-2">
                      <dt className="text-[#3A4B63]">Razorpay Payment ID</dt>
                      <dd className="font-mono font-semibold text-[#132238] tabular-nums">
                        {queryParams.paymentId}
                      </dd>
                    </div>
                  )}
                  {queryParams.orderId && (
                    <div className="flex items-center justify-between sm:block sm:col-span-2">
                      <dt className="text-[#3A4B63]">Order Reference</dt>
                      <dd className="font-mono font-semibold text-[#132238] tabular-nums">
                        {queryParams.orderId}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>

            {/* Right Visual Bundle Showcase */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF8F3] rounded-xl border border-[#132238]/10 p-4">
              <div className="overflow-hidden rounded-lg border border-[#132238]/10 bg-white">
                <ResilientImage
                  src="/assets/aistudio/Kids_Learning_Activities_Super_Bundle_f5a0dd0a.png"
                  alt="Kids Learning Activities Super Bundle – 15,000+ Printable Pages"
                  className="w-full h-auto object-contain"
                  fallbackTitle="Kids Learning Activities Super Bundle"
                  fallbackSubtitle="15,000+ Printable Pages · Ages 2–7"
                />
              </div>
              <div className="mt-4 pt-3 border-t border-[#132238]/10 flex items-start gap-2.5 text-xs text-[#3A4B63]">
                <ShieldCheck className="w-4 h-4 text-[#1F7A5A] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Backed by our <strong>7-Day Money-Back Guarantee</strong>. Save your confirmation receipt email
                  for lifetime re-access anytime.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How to Access & Start Printing (Interactive Checklist) */}
        <section
          id="access-steps"
          aria-labelledby="access-steps-heading"
          className="bg-white rounded-2xl border border-[#132238]/12 p-5 sm:p-8 shadow-xs"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1E5B88]">Quick Start Guide</p>
            <h2
              id="access-steps-heading"
              className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#132238]"
            >
              3 Simple Steps to Open &amp; Print Your Activities
            </h2>
            <p className="mt-1.5 text-sm text-[#3A4B63]">
              Tick off each step as you go so everything is saved safely on your phone or computer.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {[
              {
                key: 'inbox',
                step: '01',
                title: 'Open Your Product PDF',
                description:
                  'Click "Access Product (Open PDF)" above to open your clickable resource guide and tap any category card to access all Google Drive folders.',
                icon: FolderOpen,
              },
              {
                key: 'backup',
                step: '02',
                title: 'Save a Backup Copy',
                description:
                  'Download or add the organized category folders (Ages 2–7) to your Google Drive, laptop, or tablet so you always have instant access.',
                icon: FolderOpen,
              },
              {
                key: 'print',
                step: '03',
                title: 'Print on A4 Paper',
                description:
                  'Choose 10–15 pages for the week, print in Color or Black & White, and try laminating tracing sheets for reusable dry-erase fun.',
                icon: Printer,
              },
            ].map((item) => {
              const Icon = item.icon;
              const checked = Boolean(completedSteps[item.key]);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleSetupStep(item.key)}
                  className={`text-left p-4 sm:p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                    checked
                      ? 'bg-[#E7F5EE]/70 border-[#1F7A5A]/35'
                      : 'bg-[#FAF8F3] border-[#132238]/10 hover:border-[#1E5B88]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1E5B88] tabular-nums">
                        Step {item.step}
                      </span>
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center border transition-colors ${
                          checked
                            ? 'bg-[#1F7A5A] border-[#1F7A5A] text-white'
                            : 'bg-white border-[#132238]/20 text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Icon className="w-4 h-4 text-[#132238] shrink-0" aria-hidden="true" />
                      <h3 className="font-display font-bold text-base text-[#132238]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#3A4B63] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-3 text-xs font-semibold text-[#1F7A5A]">
                    {checked ? 'Completed' : 'Tap to mark done'}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom 2-Column Support Lookup + Share Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Support / Missing Link Helper */}
          <section
            aria-labelledby="support-helper-heading"
            className="lg:col-span-7 bg-white rounded-2xl border border-[#132238]/12 p-5 sm:p-7 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E5B88]">
                <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Need Download Help?</span>
              </div>
              <h2
                id="support-helper-heading"
                className="mt-1.5 font-display font-bold text-lg sm:text-xl text-[#132238]"
              >
                Didn’t See the Email Within 5 Minutes?
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#3A4B63] leading-relaxed">
                Enter your checkout email or Razorpay Payment ID below to send a quick support request—we will
                resend your bundle link promptly.
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="thankyou-email"
                    className="block text-xs font-semibold text-[#132238] mb-1"
                  >
                    Checkout Email
                  </label>
                  <input
                    id="thankyou-email"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-sm bg-[#FAF8F3] border border-[#132238]/15 rounded-lg text-[#132238] placeholder:text-[#3A4B63]/50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="thankyou-payment-id"
                    className="block text-xs font-semibold text-[#132238] mb-1"
                  >
                    Razorpay Payment ID (Optional)
                  </label>
                  <input
                    id="thankyou-payment-id"
                    type="text"
                    value={paymentRef}
                    onChange={(e) => setPaymentRef(e.target.value)}
                    placeholder="pay_XXXXXXXXXXXXXX"
                    className="w-full px-3 py-2 text-sm font-mono bg-[#FAF8F3] border border-[#132238]/15 rounded-lg text-[#132238] placeholder:text-[#3A4B63]/50"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#132238]/10 flex flex-wrap items-center gap-3">
              <a
                href={supportMailtoHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#132238] hover:bg-[#1E3354] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Email Support Team</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopyText(supportBodyText, 'support')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#132238] bg-[#FAF8F3] hover:bg-[#EAF4FB] border border-[#132238]/12 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey === 'support' ? (
                  <>
                    <Check className="w-4 h-4 text-[#1F7A5A] shrink-0" aria-hidden="true" />
                    <span>Details Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#1E5B88] shrink-0" aria-hidden="true" />
                    <span>Copy Support Details</span>
                  </>
                )}
              </button>

              <span className="text-xs text-[#3A4B63]">
                {PRODUCT_CONFIG.contactEmail}
              </span>
            </div>
          </section>

          {/* Share & Helpful Links Card */}
          <section
            aria-labelledby="share-bundle-heading"
            className="lg:col-span-5 bg-white rounded-2xl border border-[#132238]/12 p-5 sm:p-7 shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1F7A5A]">
                <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Helpful Resources</span>
              </div>
              <h2
                id="share-bundle-heading"
                className="mt-1.5 font-display font-bold text-lg sm:text-xl text-[#132238]"
              >
                Share With Parents &amp; Teachers
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#3A4B63] leading-relaxed">
                Know another parent, preschool teacher, or homeschooler who would enjoy screen-free printable
                activities? Share the bundle page with them.
              </p>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#1F7A5A] hover:bg-[#176147] rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Share on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopyText(homeUrl, 'share')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#132238] bg-[#FAF8F3] hover:bg-[#EAF4FB] border border-[#132238]/12 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedKey === 'share' ? (
                    <>
                      <Check className="w-4 h-4 text-[#1F7A5A] shrink-0" aria-hidden="true" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#1E5B88] shrink-0" aria-hidden="true" />
                      <span>Copy Store Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#132238]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
              <a
                href={LEGAL_ROUTE_MAP.refund}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalPage('refund');
                }}
                className="font-semibold text-[#1E5B88] hover:underline"
              >
                7-Day Refund Policy
              </a>
              <span className="text-[#3A4B63]/40" aria-hidden="true">
                ·
              </span>
              <a
                href={LEGAL_ROUTE_MAP.license}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalPage('license');
                }}
                className="font-semibold text-[#1E5B88] hover:underline"
              >
                PLR/MRR Rights Guide
              </a>
              <span className="text-[#3A4B63]/40" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={onBackHome}
                className="font-semibold text-[#132238] hover:underline cursor-pointer"
              >
                Home Page
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
