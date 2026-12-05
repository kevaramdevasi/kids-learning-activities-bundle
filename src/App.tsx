/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnnouncementAndNav } from './components/AnnouncementAndNav';
import { HeroSection } from './components/HeroSection';
import { ProblemsAndCategoriesSections } from './components/ProblemsAndCategoriesSections';
import { PreviewGallerySection } from './components/PreviewGallerySection';
import { AgesStepsAndBenefitsSections } from './components/AgesStepsAndBenefitsSections';
import { ComparisonAndSocialSections } from './components/ComparisonAndSocialSections';
import { RightsOfferAndTestimonialsSections } from './components/RightsOfferAndTestimonialsSections';
import { FaqSection } from './components/FaqSection';
import { FairWarningSection } from './components/FairWarningSection';
import { FinalCtaAndFooter, LegalDocKey } from './components/FinalCtaAndFooter';
import { CheckoutModal, PolicyModal } from './components/CheckoutAndPolicyModals';
import { ExitOfferModal } from './components/ExitOfferModal';
import { SocialSignalToast } from './components/SocialSignalToast';
import { PRODUCT_CONFIG } from './config/productConfig';
import { trackConversionEvent } from './utils/analytics';

export default function App() {
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  useEffect(() => {
    trackConversionEvent('view_bundle_page', { source: 'page_load' });
  }, []);

  const handlePrimaryAction = (source: string) => {
    trackConversionEvent('begin_checkout', { source });

    if (PRODUCT_CONFIG.checkoutUrl && PRODUCT_CONFIG.checkoutUrl.trim().length > 0) {
      window.location.assign(PRODUCT_CONFIG.checkoutUrl);
      return;
    }

    setIsCheckoutModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#132238] overflow-x-clip">
      <AnnouncementAndNav onPrimaryAction={handlePrimaryAction} />

      <main className="flex-1">
        <HeroSection onPrimaryAction={handlePrimaryAction} />

        <ProblemsAndCategoriesSections />

        <PreviewGallerySection onPrimaryAction={handlePrimaryAction} />

        <AgesStepsAndBenefitsSections />

        <ComparisonAndSocialSections onPrimaryAction={handlePrimaryAction} />

        <RightsOfferAndTestimonialsSections onPurchaseClick={handlePrimaryAction} />

        <FaqSection />

        <FairWarningSection onPurchaseClick={handlePrimaryAction} />
      </main>

      <FinalCtaAndFooter
        onPurchaseClick={handlePrimaryAction}
        onOpenLegalModal={(doc) => setActiveLegalDoc(doc)}
      />

      <SocialSignalToast />

      <ExitOfferModal onClaimAccess={() => handlePrimaryAction('exit_offer_cta')} />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
      />

      <PolicyModal
        docKey={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
