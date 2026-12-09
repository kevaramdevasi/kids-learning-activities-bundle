export type ConversionEventName =
  | 'view_bundle_page'
  | 'explore_whats_inside'
  | 'play_video_demo'
  | 'begin_checkout'
  | 'select_gallery_category'
  | 'expand_faq'
  | 'view_thank_you_page'
  | 'proceed_to_payment';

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
    } else if (eventName === 'proceed_to_payment') {
      window.fbq('track', 'AddPaymentInfo', {
        content_name: 'Kids Learning Activities Super Bundle',
        content_type: 'product',
        value: 148,
        currency: 'INR',
        source: payload.source ?? 'checkout_modal',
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

export function trackPurchaseConversion(paymentId?: string): void {
  if (typeof window === 'undefined') return;

  const storageKey = `klb_purchase_tracked_${paymentId || 'default'}`;
  try {
    if (window.sessionStorage.getItem(storageKey) === '1') {
      return;
    }
    window.sessionStorage.setItem(storageKey, '1');
  } catch {
    // Continue even if sessionStorage is unavailable
  }

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Purchase', {
      content_name: 'Kids Learning Activities Super Bundle',
      content_type: 'product',
      value: 148,
      currency: 'INR',
      ...(paymentId ? { order_id: paymentId } : {}),
    });
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'purchase', {
      transaction_id: paymentId || undefined,
      value: 148,
      currency: 'INR',
      items: [
        {
          item_name: 'Kids Learning Activities Super Bundle',
          price: 148,
          quantity: 1,
        },
      ],
    });
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: 'purchase',
      value: 148,
      currency: 'INR',
      transaction_id: paymentId || undefined,
    });
  }
}
