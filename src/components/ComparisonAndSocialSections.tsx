import React, { useState } from 'react';
import {
  Check,
  X,
  ArrowRight,
  Home,
  GraduationCap,
  BookOpenCheck,
  Briefcase,
  Share2,
  Copy,
  ShieldCheck,
} from 'lucide-react';
import { trackConversionEvent } from '../utils/analytics';

interface ComparisonAndAudienceProps {
  onPrimaryAction: (source: string) => void;
}

const WITHOUT_BUNDLE = [
  'Spending hours searching websites for age-appropriate printables',
  'Buying separate single-topic activity books that finish in a few days',
  'Running out of fresh, screen-free ideas on busy afternoons',
  'Juggling unorganized downloads across different folders',
];

const WITH_BUNDLE = [
  '15,000+ ready-to-print worksheets, puzzles & games in one collection',
  '22 learning themes covering Alphabet, Numbers, Mazes, Emotions & more',
  'One-time digital purchase—print and reprint favorite sheets anytime',
  'Protected by our 7-Day Money-Back Guarantee for stress-free confidence',
];

const AUDIENCE_PILLARS = [
  {
    icon: Home,
    title: 'Parents at Home',
    detail: 'Quick, screen-free afternoon activities at the kitchen table.',
    bg: 'bg-[#EAF4FB]',
    color: 'text-[#1E5B88]',
  },
  {
    icon: GraduationCap,
    title: 'Preschool & Kindergarten Teachers',
    detail: 'Ready-to-print centers, tracing drills, and classroom worksheets.',
    bg: 'bg-[#FEF6DF]',
    color: 'text-[#8C5B00]',
  },
  {
    icon: BookOpenCheck,
    title: 'Homeschool Families',
    detail: 'Flexible supplementary printables tailored to your child’s pace.',
    bg: 'bg-[#E7F5EE]',
    color: 'text-[#1F7A5A]',
  },
  {
    icon: Briefcase,
    title: 'PLR & MRR Creators',
    detail: 'Customize, rebrand, or resell eligible resources under license.',
    bg: 'bg-[#FDF0ED]',
    color: 'text-[#B23929]',
  },
];

export const ComparisonAndSocialSections: React.FC<ComparisonAndAudienceProps> = ({
  onPrimaryAction,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = encodeURIComponent(
    'Check out the Kids Learning Activities Super Bundle – 15,000+ Printable Educational Pages for Ages 2–7!'
  );

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedLink(true);
        trackConversionEvent('explore_whats_inside', { source: 'social_share_copy' });
        setTimeout(() => setCopiedLink(false), 2500);
      }
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <>
      {/* NEW SECTION: BEFORE VS AFTER & PARENT DECISION SECTION */}
      <section className="bg-white pt-[20px] pb-[19px] sm:py-16 border-b border-[#132238]/8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold text-[#D94B38] mb-2">
              Make Every Learning Moment Count
            </p>
            <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
              Stop Searching Every Day. Start Printing in Seconds.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#3A4B63] leading-relaxed">
              See how one organized digital toolkit simplifies daily learning for children aged 2–7.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Before / Without */}
            <div className="rounded-2xl border border-[#132238]/12 bg-[#FAF8F3] p-5 sm:p-6">
              <p className="font-display font-bold text-base text-[#3A4B63] pb-3 border-b border-[#132238]/10">
                Without an All-in-One Collection
              </p>
              <ul className="mt-4 space-y-3">
                {WITHOUT_BUNDLE.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#3A4B63]">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-[#FDF0ED] text-[#B23929] flex items-center justify-center shrink-0">
                      <X className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After / With */}
            <div className="rounded-2xl border-2 border-[#132238] bg-[#E7F5EE]/50 p-5 sm:p-6">
              <p className="font-display font-bold text-base text-[#132238] pb-3 border-b border-[#132238]/10">
                With the Kids Learning Super Bundle
              </p>
              <ul className="mt-4 space-y-3">
                {WITH_BUNDLE.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#132238]">
                    <span className="mt-0.5 w-5 h-5 rounded-md bg-[#1F7A5A] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={() => onPrimaryAction('comparison_cta')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 text-sm sm:text-base font-bold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-xl shadow-sm transition-colors cursor-pointer"
            >
              <span>YES! GET INSTANT ACCESS TO ALL 15,000+ PAGES</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#1F7A5A] text-center">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>One-Time Digital Purchase · 7-Day Money-Back Guarantee</span>
            </p>
          </div>
        </div>
      </section>

      {/* NEW SECTION: WHO IT'S PERFECT FOR + REAL SOCIAL SHARE SIGNALS */}
      <section className="bg-[#FAF8F3] pt-[9px] pb-0 sm:py-14 border-b border-[#132238]/8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
              Built for Every Early Learning Setting
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {AUDIENCE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white rounded-xl border border-[#132238]/10 p-4 sm:p-5 flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-3"
                >
                  <div
                    className={`w-10 h-10 rounded-lg ${pillar.bg} ${pillar.color} flex items-center justify-center shrink-0`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#132238]">{pillar.title}</h3>
                    <p className="mt-1 text-sm text-[#3A4B63] leading-relaxed">{pillar.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Share With Fellow Parents & Educators */}
          <div className="mt-8 bg-white rounded-2xl border border-[#132238]/10 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-[#EAF4FB] text-[#1E5B88] flex items-center justify-center shrink-0">
                <Share2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display font-bold text-sm sm:text-base text-[#132238]">
                  Know a Parent, Teacher, or Homeschooler?
                </p>
                <p className="mt-0.5 text-sm text-[#3A4B63]">
                  Share this printable learning collection with your community.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href={`https://wa.me/?text=${shareText}%20${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#E7F5EE] text-[#1F7A5A] hover:bg-[#d3ede0] transition-colors whitespace-nowrap"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#EAF4FB] text-[#1E5B88] hover:bg-[#d7ebf8] transition-colors whitespace-nowrap"
              >
                Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#FAF8F3] border border-[#132238]/12 text-[#132238] hover:bg-[#EAF4FB] transition-colors whitespace-nowrap"
              >
                Share on X
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#132238] text-white hover:bg-[#1E3354] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{copiedLink ? 'Link Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
