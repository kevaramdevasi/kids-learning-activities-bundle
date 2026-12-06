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
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { CheckoutModal } from './components/CheckoutAndPolicyModals';
import {
  LegalDocKey,
  LEGAL_ROUTE_MAP,
  LegalPolicyPage,
  getLegalKeyFromLocation,
} from './components/LegalPolicyPage';
import { ExitOfferModal } from './components/ExitOfferModal';
import { SocialSignalToast } from './components/SocialSignalToast';
import { PRODUCT_CONFIG } from './config/productConfig';
import { trackConversionEvent } from './utils/analytics';

export default function App() {
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [activeLegalPage, setActiveLegalPage] = useState<LegalDocKey | null>(() =>
    typeof window !== 'undefined'
      ? getLegalKeyFromLocation(window.location.pathname, window.location.hash)
      : null
  );

  useEffect(() => {
    trackConversionEvent('view_bundle_page', { source: 'page_load' });
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      setActiveLegalPage(
        getLegalKeyFromLocation(window.location.pathname, window.location.hash)
      );
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const openLegalPage = (doc: LegalDocKey) => {
    const nextPath = LEGAL_ROUTE_MAP[doc];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setActiveLegalPage(doc);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (sectionId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
    }
    setActiveLegalPage(null);
    setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);
  };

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
      <AnnouncementAndNav
        onPrimaryAction={handlePrimaryAction}
        onNavigateHome={activeLegalPage ? navigateHome : undefined}
      />

      <main className="flex-1">
        {activeLegalPage ? (
          <LegalPolicyPage
            docKey={activeLegalPage}
            onSelectDoc={openLegalPage}
            onBackHome={() => navigateHome()}
            onPrimaryAction={handlePrimaryAction}
          />
        ) : (
          <>
            <HeroSection onPrimaryAction={handlePrimaryAction} />

            <ProblemsAndCategoriesSections />

            <PreviewGallerySection onPrimaryAction={handlePrimaryAction} />

            <AgesStepsAndBenefitsSections />

            <ComparisonAndSocialSections onPrimaryAction={handlePrimaryAction} />

            <RightsOfferAndTestimonialsSections onPurchaseClick={handlePrimaryAction} />

            <FaqSection />

            <FairWarningSection onPurchaseClick={handlePrimaryAction} />
          </>
        )}
      </main>

      <FinalCtaAndFooter
        onPurchaseClick={handlePrimaryAction}
        onOpenLegalPage={openLegalPage}
      />

      {!activeLegalPage && (
        <>
          <SocialSignalToast />

          <ExitOfferModal onClaimAccess={() => handlePrimaryAction('exit_offer_cta')} />
        </>
      )}

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
      />
    </div>
  );
}
