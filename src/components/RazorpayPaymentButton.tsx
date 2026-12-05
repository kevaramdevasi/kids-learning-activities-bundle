import React, { useEffect, useRef, useState } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';

interface RazorpayPaymentButtonProps {
  paymentButtonId: string;
}

export const RazorpayPaymentButton: React.FC<RazorpayPaymentButtonProps> = ({
  paymentButtonId,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl || !paymentButtonId.trim()) return;

    let isMounted = true;
    setStatus('loading');
    formEl.innerHTML = '';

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
      if (formRef.current) {
        formRef.current.innerHTML = '';
      }
    };
  }, [paymentButtonId]);

  return (
    <div className="w-full flex flex-col items-center justify-center">
      {status === 'loading' && (
        <div className="inline-flex items-center gap-2 py-2.5 px-4 text-xs font-medium text-[#3A4B63]">
          <Loader2 className="w-4 h-4 animate-spin text-[#1E5B88]" aria-hidden="true" />
          <span>Loading Razorpay secure checkout...</span>
        </div>
      )}

      {status === 'error' && (
        <div className="w-full rounded-xl bg-[#FDF0ED] border border-[#D94B38]/30 p-3 flex items-start gap-2 text-xs text-[#B23929]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Unable to load the Razorpay payment button. Please disable any script/ad blocker and try
            again.
          </span>
        </div>
      )}

      <form
        ref={formRef}
        className="w-full flex justify-center items-center min-h-[44px]"
        aria-label="Razorpay payment checkout"
      />
    </div>
  );
};
