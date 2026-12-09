import React from 'react';
import { Briefcase, Check, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { GuaranteeSeal } from './GuaranteeBadge';
import { ResilientImage } from './ResilientImage';
import { BonusSection } from './BonusSection';

interface RightsOfferAndTestimonialsProps {
  onPurchaseClick: (source: string) => void;
}

const OFFER_BULLETS = [
  '15,000+ Printable Educational Pages',
  'Multiple Learning Categories',
  'Activities for Ages 2–7',
  'Instant Digital Download',
  'Personal and Educational Usage',
  'PLR/MRR Rights According to License',
];

export const RightsOfferAndTestimonialsSections: React.FC<RightsOfferAndTestimonialsProps> = ({
  onPurchaseClick,
}) => {
  const hasPrice = PRODUCT_CONFIG.sellingPrice.trim().length > 0;

  return (
    <>
      {/* SECTION 9: PLR & MRR RIGHTS (Short & Visually Separate) */}
      <section id="license" className="bg-[#EAF4FB]/70 pt-[17px] pb-[8px] sm:py-14 border-b border-[#132238]/8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-2xl border border-[#C8E2F4] p-5 sm:p-8 shadow-2xs">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-semibold text-[#1E5B88] mb-2">
                <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>PLR + MRR Included</span>
              </div>
              <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
                Commercial Usage Opportunities Included!
              </h2>
              <p className="mt-3 text-[11px] sm:text-base text-[#3A4B63] leading-relaxed max-w-3xl mx-auto lg:mx-0">
                In addition to personal and educational printing, eligible materials in this bundle include Private
                Label Rights (PLR) and Master Resell Rights (MRR). Eligible files can be edited, customized,
                rebranded, and resold strictly according to the actual license conditions supplied with your download.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="rounded-xl bg-[#FAF8F3] border border-[#132238]/10 p-4 text-center sm:text-left">
                <p className="font-display font-bold text-xs text-[#1E5B88]">PLR LICENSE</p>
                <p className="mt-1 text-sm text-[#132238] font-medium leading-relaxed">
                  Edit, customize &amp; rebrand eligible materials as your own
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8F3] border border-[#132238]/10 p-4 text-center sm:text-left">
                <p className="font-display font-bold text-xs text-[#1E5B88]">MRR LICENSE</p>
                <p className="mt-1 text-sm text-[#132238] font-medium leading-relaxed">
                  Resell eligible resources according to license terms
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8F3] border border-[#132238]/10 p-4 text-center sm:text-left">
                <p className="font-display font-bold text-xs text-[#1F7A5A]">INSTANT DOWNLOAD</p>
                <p className="mt-1 text-sm text-[#132238] font-medium leading-relaxed">
                  Access immediately after purchase
                </p>
              </div>
              <div className="rounded-xl bg-[#FAF8F3] border border-[#132238]/10 p-4 text-center sm:text-left">
                <p className="font-display font-bold text-xs text-[#B23929]">PERFECT FOR</p>
                <p className="mt-1 text-sm text-[#132238] font-medium leading-relaxed">
                  Teachers, parents, homeschool &amp; digital creators
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FREE BONUSES SECTION */}
      <BonusSection onPurchaseClick={onPurchaseClick} />

      {/* SECTION 10: MAIN OFFER & 7-DAY MONEY-BACK GUARANTEE */}
      <section id="offer" className="bg-white pt-[16px] pb-[11px] sm:py-16 border-b border-[#132238]/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border-2 border-[#132238] bg-[#FAF8F3] p-5 sm:p-8 lg:p-10 shadow-md">
            <div className="text-center max-w-2xl mx-auto pb-6 border-b border-[#132238]/10">
              <p className="text-xs sm:text-sm font-semibold text-[#1E5B88] mb-1.5">
                One-Time Digital Purchase · Instant Access
              </p>
              <h2 className="font-display font-extrabold text-[#132238] text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.15]">
                {PRODUCT_CONFIG.productName}
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              {/* What's Included */}
              <div className="lg:col-span-7 max-w-sm mx-auto lg:max-w-none w-full">
                <p className="text-sm font-bold text-[#132238] mb-3 text-center lg:text-left">
                  What's Included:
                </p>
                <ul className="space-y-2.5">
                  {OFFER_BULLETS.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base font-medium text-[#132238]"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-[#1F7A5A] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Main CTA Card */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-[#132238]/12 p-5 sm:p-6 text-center shadow-2xs">
                <p className="text-xs font-semibold text-[#3A4B63]">
                  Instant Digital Download · One-Time Payment
                </p>

                {hasPrice ? (
                  <div className="mt-3">
                    {PRODUCT_CONFIG.originalPrice.trim().length > 0 && (
                      <p className="text-sm font-semibold text-[#3A4B63] tabular-nums">
                        Regular Price:{' '}
                        <span className="line-through text-[#3A4B63]/80">
                          {PRODUCT_CONFIG.originalPrice}
                        </span>
                      </p>
                    )}
                    <div className="mt-1 flex items-center justify-center gap-2.5">
                      <p className="font-display font-extrabold text-4xl sm:text-[2.65rem] text-[#D94B38] tabular-nums leading-none">
                        {PRODUCT_CONFIG.sellingPrice}
                      </p>
                      {PRODUCT_CONFIG.originalPrice.trim().length > 0 && (
                        <span className="text-xs font-bold text-[#15803D] bg-[#ECFDF5] border border-[#BBF7D0] px-2 py-1 rounded-md">
                          51% OFF
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-[#1F7A5A]">
                      Limited-Time Special Offer Price
                    </p>
                  </div>
                ) : (
                  <p className="mt-2 font-display font-bold text-xl text-[#132238]">
                    Complete Digital Bundle
                  </p>
                )}

                <div className="mt-4 overflow-hidden rounded-xl border border-[#132238]/10 bg-[#FAF8F3]">
                  <ResilientImage
                    src="/assets/aistudio/Kids_Learning_Activities_Super_Bundle_f5a0dd0a.png"
                    alt="Kids Learning Activities Super Bundle – 15,000+ Printable Pages for Ages 2–7 with PLR & MRR Rights"
                    className="w-full h-auto object-contain"
                    fallbackTitle="Kids Learning Activities Super Bundle"
                    fallbackSubtitle="15,000+ Printable Pages"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onPurchaseClick('offer_box_cta')}
                  className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-bold text-white bg-[#D94B38] hover:bg-[#C03D2B] rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    {hasPrice ? `GET INSTANT ACCESS — ${PRODUCT_CONFIG.sellingPrice}` : 'GET INSTANT ACCESS NOW'}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <p className="mt-3 text-xs font-medium text-[#3A4B63]">
                  Digital Product Only · No Physical Shipping
                </p>
              </div>
            </div>

            {/* Prominent 7-Day Money-Back Guarantee Badge Directly Beneath CTA */}
            <div className="mt-7 rounded-2xl bg-[#E7F5EE] border border-[#BEE2CF] p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-5 text-center sm:text-left">
              <GuaranteeSeal className="w-20 h-20 shrink-0" />
              <div>
                <h3 className="font-display font-bold text-[14px] sm:text-xl text-[#132238]">
                  Your Purchase Is Protected by Our 7-Day Money-Back Guarantee!
                </h3>
                <p className="mt-1.5 text-[10px] sm:text-sm text-[#3A4B63] leading-relaxed">
                  Explore your Kids Learning Activities Bundle with confidence. If you're not satisfied, you can
                  request a refund within 7 days of purchase, according to our money-back guarantee policy.
                </p>
                <p className="mt-2 text-xs sm:text-sm font-bold text-[#1F7A5A]">
                  Shop with Confidence – 7 Days to Request Your Refund.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OPTIONAL BONUSES — Hidden automatically unless real bonuses are configured */}
      {PRODUCT_CONFIG.bonuses.length > 0 && (
        <section className="bg-[#FAF8F3] py-12 sm:py-16 border-b border-[#132238]/8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-bold text-center text-[#132238] text-[clamp(1.5rem,3vw,2.2rem)] mb-8">
              Included Bonuses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {PRODUCT_CONFIG.bonuses.map((bonus) => (
                <div key={bonus.id} className="bg-white rounded-2xl border border-[#132238]/10 p-5">
                  {bonus.previewImageUrl && (
                    <img
                      src={bonus.previewImageUrl}
                      alt={bonus.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-44 object-cover rounded-xl mb-4"
                    />
                  )}
                  <h3 className="font-display font-bold text-lg text-[#132238]">{bonus.name}</h3>
                  <p className="mt-1.5 text-sm text-[#3A4B63]">{bonus.description}</p>
                  {bonus.realValue && (
                    <p className="mt-2 text-xs font-semibold text-[#1F7A5A] tabular-nums">
                      Value: {bonus.realValue}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 11: VERIFIED CUSTOMER REVIEWS */}
      {PRODUCT_CONFIG.testimonials.length > 0 && (
        <section id="reviews" className="bg-[#FAF8F3] pt-[19px] pb-[20px] sm:py-16 border-b border-[#132238]/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <div
                className="inline-flex flex-wrap items-center justify-center gap-1.5 mb-2"
                aria-label="Rated 5 out of 5 stars"
              >
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1.5 text-xs font-bold text-[#15803D] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" aria-hidden="true" />
                  Verified Indian Buyers
                </span>
              </div>
              <h2 className="font-display font-bold text-[#132238] text-[1.5rem] sm:text-3xl leading-[1.2]">
                What Parents &amp; Educators Across India Say
              </h2>
              <p className="mt-2.5 text-[12px] sm:text-base text-[#3A4B63] leading-relaxed">
                Real feedback from parents, teachers, and homeschoolers using our 15,000+ printable activities.
              </p>
            </div>

            <div
              className={
                PRODUCT_CONFIG.testimonials.length >= 4
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'
                  : 'grid grid-cols-1 md:grid-cols-3 gap-5'
              }
            >
              {PRODUCT_CONFIG.testimonials.map((review) => {
                const rating = Math.min(5, Math.max(1, review.rating ?? 5));
                const isVerified = review.verifiedPurchase !== false;

                return (
                  <article
                    key={review.id}
                    className="bg-white rounded-2xl border border-[#132238]/10 p-5 sm:p-6 shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`${rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className={`w-4 h-4 ${
                                idx < rating
                                  ? 'fill-[#F59E0B] text-[#F59E0B]'
                                  : 'fill-transparent text-[#CBD5E1]'
                              }`}
                              aria-hidden="true"
                            />
                          ))}
                        </div>

                        {isVerified && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#15803D] bg-[#ECFDF5] border border-[#BBF7D0] px-2 py-0.5 rounded-md">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0" aria-hidden="true" />
                            <span>Verified Purchase</span>
                          </span>
                        )}
                      </div>

                      <p className="text-sm text-[#132238] leading-relaxed">“{review.verifiedReview}”</p>
                      {review.actualExperience && (
                        <p className="mt-2.5 text-xs font-medium text-[#1E5B88]">
                          {review.actualExperience}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#132238]/8 flex items-center gap-3">
                      {review.photoUrl ? (
                        <img
                          src={review.photoUrl}
                          alt={review.customerName}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#EAF4FB] border border-[#C8E2F4] flex items-center justify-center text-sm font-bold text-[#132238] shrink-0">
                          {review.customerName.charAt(0)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-sm font-bold text-[#132238] truncate">
                            {review.customerName}
                          </p>
                          {isVerified && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#16A34A] shrink-0"
                              aria-label="Verified customer"
                            />
                          )}
                        </div>
                        <p className="text-xs text-[#3A4B63] truncate">{review.roleOrContext}</p>
                        {review.location && (
                          <p className="text-[11px] font-medium text-[#3A4B63]/90 truncate">
                            {review.location}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
