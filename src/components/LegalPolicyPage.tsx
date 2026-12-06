import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, RefreshCw, Briefcase, Mail, CheckCircle2 } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';

export type LegalDocKey = 'terms' | 'privacy' | 'refund' | 'license';

export const LEGAL_ROUTE_MAP: Record<LegalDocKey, string> = {
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
  refund: '/refund-policy',
  license: '/plr-mrr-license',
};

export function getLegalKeyFromLocation(pathname: string, hash: string): LegalDocKey | null {
  const normalizedPath = pathname.toLowerCase().replace(/\/+$/, '');
  const normalizedHash = hash.toLowerCase().replace(/^#\/?/, '');

  const check = (value: string): LegalDocKey | null => {
    if (value === '/privacy-policy' || value === 'privacy-policy' || value === 'privacy') return 'privacy';
    if (value === '/terms-and-conditions' || value === 'terms-and-conditions' || value === 'terms') return 'terms';
    if (value === '/refund-policy' || value === 'refund-policy' || value === 'refund') return 'refund';
    if (value === '/plr-mrr-license' || value === 'plr-mrr-license' || value === 'license') return 'license';
    return null;
  };

  return check(normalizedPath) ?? check(normalizedHash);
}

interface LegalSectionBlock {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface LegalPageContent {
  title: string;
  subtitle: string;
  lastUpdated: string;
  icon: React.ComponentType<{ className?: string }>;
  sections: LegalSectionBlock[];
}

const LEGAL_PAGES: Record<LegalDocKey, LegalPageContent> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How we collect, protect, and use your information when you browse or purchase from Kids Learning Bundle.',
    lastUpdated: 'December 2026',
    icon: ShieldCheck,
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          `When you visit ${PRODUCT_CONFIG.productName} or complete a digital purchase, we only collect the information necessary to process your order and deliver your digital files.`,
        ],
        bullets: [
          'Contact and billing details submitted at checkout (such as your name, email address, and phone number) so we can send your instant download link and order receipt.',
          'Order transaction references provided by our payment partner (Razorpay) to confirm payment status and assist with support or refund requests.',
          'Basic browser session data (such as countdown timer state or essential page interactions) used strictly for site functionality.',
        ],
      },
      {
        heading: '2. Payment Processing & Security',
        paragraphs: [
          'All online payments (UPI, Credit/Debit Cards, NetBanking, and Wallets) are processed securely through Razorpay’s encrypted payment gateway.',
          'We never see, collect, or store your full debit/credit card numbers, CVV codes, UPI PINs, or bank login credentials on our servers.',
        ],
      },
      {
        heading: '3. How We Use Your Information',
        bullets: [
          'To deliver immediate digital download access to the 15,000+ Printable Educational Activities Super Bundle.',
          'To respond to customer support inquiries, technical download requests, and 7-Day Money-Back Guarantee refund claims.',
          'To prevent unauthorized transactions, fraud, or misuse of our digital delivery links.',
        ],
      },
      {
        heading: '4. Cookies, Analytics & Third-Party Tools',
        paragraphs: [
          'We may use standard cookies or privacy-safe analytics pixels (such as Meta Pixel or Google Analytics, if enabled) to measure ad performance and improve user experience. You can control or disable cookies anytime through your browser settings.',
          'We never sell, rent, or trade your personal email address or contact information to unrelated third parties.',
        ],
      },
      {
        heading: '5. Children’s Privacy',
        paragraphs: [
          'Although our printable activities are designed for children aged 2–7, this website and checkout are strictly intended for parents, guardians, teachers, and adult buyers (18+). We do not knowingly collect personal information directly from children.',
        ],
      },
      {
        heading: '6. Your Rights & Contact',
        paragraphs: [
          `You may request access to, correction of, or deletion of your order contact details at any time by writing to ${PRODUCT_CONFIG.contactEmail}.`,
        ],
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Please read these terms carefully before purchasing or downloading the Kids Learning Activities Super Bundle.',
    lastUpdated: 'December 2026',
    icon: FileText,
    sections: [
      {
        heading: '1. Nature of the Digital Product',
        paragraphs: [
          `${PRODUCT_CONFIG.productName} is a 100% digital downloadable educational resource collection (worksheets, flashcards, coloring sheets, tracing activities, puzzles, and printable games for ages 2–7).`,
          'No physical books, CDs, USB drives, or printed packages will be shipped to your address.',
        ],
      },
      {
        heading: '2. Pricing & One-Time Payment',
        paragraphs: [
          `Access to the complete bundle is offered for a one-time payment (${PRODUCT_CONFIG.sellingPrice || 'as displayed at checkout'}). There are no recurring subscriptions, hidden monthly fees, or automatic rebills.`,
        ],
      },
      {
        heading: '3. Digital Delivery & Access',
        paragraphs: [
          PRODUCT_CONFIG.deliveryMethod,
          'Because digital files are delivered immediately, please save a backup copy of your downloaded folders to your computer, tablet, or cloud storage.',
        ],
      },
      {
        heading: '4. Permitted Usage & Intellectual Property',
        bullets: [
          'Personal & Educational Use: Parents, teachers, and homeschoolers may print unlimited copies for home, preschool, kindergarten, and classroom use.',
          'Commercial Rights (PLR/MRR): Eligible materials include Private Label Rights (PLR) and Master Resell Rights (MRR) strictly subject to the official license terms included inside your download package.',
          'Prohibited Conduct: You may not use our brand name, website copy, or promotional assets to impersonate the official brand or violate applicable laws.',
        ],
      },
      {
        heading: '5. Educational Results & Disclaimers',
        paragraphs: [
          'Every child learns and progresses at an individual pace. Worksheets and printable activities are intended as helpful early-learning practice tools and do not guarantee specific academic outcomes.',
        ],
      },
      {
        heading: '6. Limitation of Liability & Governing Law',
        paragraphs: [
          'To the fullest extent permitted by applicable Indian law, our total liability for any claim arising out of your purchase shall not exceed the amount actually paid by you for the bundle.',
        ],
      },
    ],
  },
  refund: {
    title: 'Refund Policy',
    subtitle: '7-Day Money-Back Guarantee for stress-free confidence when exploring our printable learning bundle.',
    lastUpdated: 'December 2026',
    icon: RefreshCw,
    sections: [
      {
        heading: '1. Our 7-Day Money-Back Guarantee',
        paragraphs: [
          PRODUCT_CONFIG.refundPolicySummary,
          'You have 7 full calendar days from the date of your purchase to review the bundle and make sure it fits your family, classroom, or creative needs.',
        ],
      },
      {
        heading: '2. How to Request a Refund',
        paragraphs: [
          PRODUCT_CONFIG.refundRequestMethod,
        ],
        bullets: [
          `Send an email to ${PRODUCT_CONFIG.contactEmail} with the subject line "Refund Request".`,
          'Include your Razorpay Payment ID / Order Receipt and the email address used during checkout.',
          'Optionally share a brief note about what did not work for you so we can continue improving.',
        ],
      },
      {
        heading: '3. Refund Processing Timeline',
        bullets: [
          'Our digital support team reviews and approves eligible refund requests within 1–2 business days.',
          'Once approved, refunds are initiated directly back to your original payment method (UPI, Debit/Credit Card, or NetBanking) via Razorpay.',
          'Banks and UPI/card providers typically credit the refunded amount within 5–7 business days.',
        ],
      },
      {
        heading: '4. Download Issues or Duplicate Orders',
        paragraphs: [
          `If you accidentally ordered twice or experienced any trouble opening your download link, email ${PRODUCT_CONFIG.contactEmail} anytime and we will immediately send fresh access or process a duplicate-charge refund.`,
        ],
      },
    ],
  },
  license: {
    title: 'PLR / MRR License Information',
    subtitle: 'Clear summary of your Private Label Rights (PLR) and Master Resell Rights (MRR) for eligible bundle files.',
    lastUpdated: 'December 2026',
    icon: Briefcase,
    sections: [
      {
        heading: '1. Overview of Included Commercial Rights',
        paragraphs: [
          PRODUCT_CONFIG.licenseSummary,
          'Your download package contains the official license documentation detailing exactly which folders and resource packs carry PLR and/or MRR permissions.',
        ],
      },
      {
        heading: '2. What You CAN Do with Eligible Files',
        bullets: [
          'Print unlimited physical sheets for your own children, students, daycare, or homeschool group.',
          'Edit, customize, translate, or add your own brand logo/cover to eligible PLR materials.',
          'Bundle or resell eligible MRR/PLR digital products directly to customers under the rules defined in the included license file.',
        ],
      },
      {
        heading: '3. What You CANNOT Do',
        bullets: [
          'You may not give away the entire master bundle for free as a public download without following the license terms.',
          'You may not use misleading "get-rich-quick" or guaranteed profit claims when promoting or reselling eligible digital resources.',
          'You may not falsely claim copyright ownership over third-party platform trademarks or represent yourself as the original brand owner.',
        ],
      },
      {
        heading: '4. Commercial & Earnings Disclaimer',
        paragraphs: [
          'Including PLR and MRR rights provides commercial flexibility, not a business opportunity guarantee. Any sales or revenue you generate depend solely on your own effort, marketing, pricing, audience, and compliance with platform policies.',
        ],
      },
    ],
  },
};

interface LegalPolicyPageProps {
  docKey: LegalDocKey;
  onSelectDoc: (doc: LegalDocKey) => void;
  onBackHome: () => void;
  onPrimaryAction: (source: string) => void;
}

export const LegalPolicyPage: React.FC<LegalPolicyPageProps> = ({
  docKey,
  onSelectDoc,
  onBackHome,
  onPrimaryAction,
}) => {
  const page = LEGAL_PAGES[docKey];
  const Icon = page.icon;

  return (
    <div className="bg-[#FAF8F3] py-8 sm:py-12 border-b border-[#132238]/8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Back link + Quick Policy Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E5B88] hover:text-[#132238] cursor-pointer self-start"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Kids Learning Bundle</span>
          </button>

          <nav aria-label="Policy page tabs" className="flex flex-wrap gap-2">
            {(
              [
                ['privacy', 'Privacy Policy'],
                ['terms', 'Terms & Conditions'],
                ['refund', 'Refund Policy'],
                ['license', 'PLR/MRR License'],
              ] as [LegalDocKey, string][]
            ).map(([key, label]) => (
              <a
                key={key}
                href={LEGAL_ROUTE_MAP[key]}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectDoc(key);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  docKey === key
                    ? 'bg-[#132238] text-white'
                    : 'bg-white border border-[#132238]/12 text-[#3A4B63] hover:text-[#132238] hover:bg-[#EAF4FB]'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        {/* Main Policy Document Card */}
        <article className="bg-white rounded-2xl border border-[#132238]/12 p-5 sm:p-8 lg:p-10 shadow-xs">
          <header className="pb-6 border-b border-[#132238]/10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E5B88] mb-2">
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Official Store Policy · Last Updated {page.lastUpdated}</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#132238]">
              {page.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#3A4B63] leading-relaxed">
              {page.subtitle}
            </p>
          </header>

          <div className="mt-6 space-y-6">
            {page.sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-display font-bold text-base sm:text-lg text-[#132238]">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((para, idx) => (
                  <p key={idx} className="text-sm text-[#3A4B63] leading-relaxed">
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3A4B63] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#1F7A5A] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Support & Action Box */}
          <div className="mt-8 pt-6 border-t border-[#132238]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3A4B63]">
              <Mail className="w-4 h-4 text-[#1E5B88] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#132238]">Need Help or Have Questions?</p>
                <p>
                  Email us at{' '}
                  <a
                    href={`mailto:${PRODUCT_CONFIG.contactEmail}`}
                    className="font-semibold text-[#1E5B88] hover:underline"
                  >
                    {PRODUCT_CONFIG.contactEmail}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBackHome}
                className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#132238] bg-[#FAF8F3] hover:bg-[#EAF4FB] border border-[#132238]/12 rounded-xl cursor-pointer"
              >
                Return to Bundle Page
              </button>
              <button
                type="button"
                onClick={() => onPrimaryAction(`policy_${docKey}_cta`)}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-xl shadow-xs cursor-pointer"
              >
                Get Access ({PRODUCT_CONFIG.sellingPrice || 'Order Now'})
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
