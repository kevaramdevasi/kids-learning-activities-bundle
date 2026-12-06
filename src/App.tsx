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
import {
  ThankYouPage,
  isThankYouLocation,
} from './components/ThankYouPage';
import { ExitOfferModal } from './components/ExitOfferModal';
import { SocialSignalToast } from './components/SocialSignalToast';
import { PRODUCT_CONFIG } from './config/productConfig';
import { trackConversionEvent } from './utils/analytics';

type ActiveView = 'home' | 'thankyou' | LegalDocKey;

function resolveViewFromLocation(): ActiveView {
  if (typeof window === 'undefined') return 'home';
  const { pathname, hash } = window.location;
  if (isThankYouLocation(pathname, hash)) return 'thankyou';
  return getLegalKeyFromLocation(pathname, hash) ?? 'home';
}

export default function App() {
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>(resolveViewFromLocation);

  useEffect(() => {
    if (activeView === 'home') {
      trackConversionEvent('view_bundle_page', { source: 'page_load' });
    }
  }, [activeView]);

  useEffect(() => {
    const syncFromLocation = () => {
      setActiveView(resolveViewFromLocation());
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
    setActiveView(doc);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = (sectionId?: string) => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
    }
    setActiveView('home');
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

  const isLegalPage = activeView !== 'home' && activeView !== 'thankyou';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#132238] overflow-x-clip">
      <AnnouncementAndNav
        onPrimaryAction={handlePrimaryAction}
        onNavigateHome={activeView !== 'home' ? navigateHome : undefined}
        isThankYouPage={activeView === 'thankyou'}
      />

      <main className="flex-1">
        {activeView === 'thankyou' ? (
          <ThankYouPage
            onBackHome={() => navigateHome()}
            onOpenLegalPage={openLegalPage}
          />
        ) : isLegalPage ? (
          <LegalPolicyPage
            docKey={activeView}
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
        hideMobileStickyBar={activeView !== 'home'}
      />

      {activeView === 'home' && (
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
