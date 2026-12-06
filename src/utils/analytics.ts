export type ConversionEventName =
  | 'view_bundle_page'
  | 'explore_whats_inside'
  | 'play_video_demo'
  | 'begin_checkout'
  | 'select_gallery_category'
  | 'expand_faq';

interface ConversionPayload {
  source?: string;
  label?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackConversionEvent(
  eventName: ConversionEventName,
  payload: ConversionPayload = {}
): void {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_category: 'landing_page_funnel',
      event_label: payload.label ?? payload.source ?? '',
    });
  }

  if (typeof window.fbq === 'function') {
    if (eventName === 'begin_checkout') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: 'Kids Learning Activities Super Bundle',
        value: 148,
        currency: 'INR',
        source: payload.source ?? 'landing_page',
      });
    } else if (eventName === 'view_bundle_page') {
      window.fbq('track', 'ViewContent', {
        content_name: 'Kids Learning Activities Super Bundle',
        value: 148,
        currency: 'INR',
      });
    } else {
      window.fbq('trackCustom', eventName, payload);
    }
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
  }
}
