import React, { useEffect, useRef, useState } from 'react';
import { Loader2, AlertCircle, Lock, ArrowRight } from 'lucide-react';
import { PRODUCT_CONFIG } from '../config/productConfig';
import { trackConversionEvent } from '../utils/analytics';

interface RazorpayPaymentButtonProps {
  paymentButtonId: string;
}

export const RazorpayPaymentButton: React.FC<RazorpayPaymentButtonProps> = ({
  paymentButtonId,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const lastTrackedRef = useRef<number>(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const triggerAddPaymentInfo = () => {
    const now = Date.now();
    if (now - lastTrackedRef.current < 800) return;
    lastTrackedRef.current = now;
    trackConversionEvent('proceed_to_payment', { source: 'checkout_modal_cta' });
  };

  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl || !paymentButtonId.trim()) return;

    let isMounted = true;
    setStatus('loading');
    formEl.innerHTML = '';

    const handleNativeCaptureClick = () => {
      if (!isMounted) return;
      triggerAddPaymentInfo();
    };

    formEl.addEventListener('click', handleNativeCaptureClick, true);

    const checkInjected = () => {
      if (!isMounted || !formRef.current) return false;
      return (
        formRef.current.children.length > 1 ||
        formRef.current.querySelector('.razorpay-payment-button, button, a, iframe') !== null
      );
    };

    const observer = new MutationObserver(() => {
      if (checkInjected()) {
        setStatus('ready');
      }
    });

    observer.observe(formEl, { childList: true, subtree: true });

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/payment-button.js';
    script.setAttribute('data-payment_button_id', paymentButtonId.trim());
    script.async = true;

    script.onload = () => {
      if (!isMounted) return;
      setTimeout(() => {
        if (checkInjected()) {
          setStatus('ready');
        }
      }, 250);
    };

    script.onerror = () => {
      if (isMounted) {
        setStatus('error');
      }
    };

    formEl.appendChild(script);

    return () => {
      isMounted = false;
      observer.disconnect();
      formEl.removeEventListener('click', handleNativeCaptureClick, true);
      if (formRef.current) {
        formRef.current.innerHTML = '';
      }
    };
  }, [paymentButtonId]);

  const priceLabel = PRODUCT_CONFIG.sellingPrice.trim()
    ? `Complete Order — ${PRODUCT_CONFIG.sellingPrice}`
    : 'Complete Secure Order';

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {status === 'error' ? (
        <div className="w-full rounded-xl bg-[#FDF0ED] border border-[#D94B38]/30 p-3 flex items-start gap-2 text-xs text-[#B23929]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Unable to load secure checkout. Please disable any script/ad blocker and try again.
          </span>
        </div>
      ) : (
        <div
          className="group relative w-full rounded-xl focus-within:ring-2 focus-within:ring-[#132238] focus-within:ring-offset-2"
          onClickCapture={() => {
            if (status === 'ready') {
              triggerAddPaymentInfo();
            }
          }}
        >
          {/* Custom Branded Visible Button */}
          <div
            aria-hidden="true"
            className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-display font-bold text-white rounded-xl shadow-sm transition-colors whitespace-nowrap select-none ${
              status === 'ready'
                ? 'bg-[#D94B38] group-hover:bg-[#C03D2B]'
                : 'bg-[#D94B38]/80 cursor-wait'
            }`}
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Preparing Secure Payment...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 shrink-0" />
                <span>{priceLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </>
            )}
          </div>

          {/* Invisible Full-Area Razorpay Interactive Layer */}
          <form
            ref={formRef}
            aria-label="Complete secure payment"
            className={`absolute inset-0 z-10 w-full h-full opacity-0 overflow-hidden [&>span]:!block [&>span]:!w-full [&>span]:!h-full [&>span>a]:!block [&>span>a]:!w-full [&>span>a]:!h-full [&>span>a>div]:!w-full [&>span>a>div]:!h-full [&>button]:!w-full [&>button]:!h-full [&_*]:!cursor-pointer ${
              status === 'ready' ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          />
        </div>
      )}
    </div>
  );
};
