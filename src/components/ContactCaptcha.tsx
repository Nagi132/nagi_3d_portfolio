import Script from 'next/script';
import { useImperativeHandle, useRef, useState, type Ref } from 'react';

interface RecaptchaApi {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: {
    sitekey: string;
    callback: () => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }) => number;
  getResponse: (widgetId: number) => string;
  reset: (widgetId: number) => void;
}

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi;
  }
}

export interface ContactCaptchaHandle {
  getResponse: () => string;
  reset: () => void;
}

export default function ContactCaptcha({ siteKey, ref }: {
  siteKey: string;
  ref: Ref<ContactCaptchaHandle>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const [status, setStatus] = useState('Loading verification…');

  useImperativeHandle(ref, () => ({
    getResponse: () => widgetId.current === null
      ? ''
      : window.grecaptcha?.getResponse(widgetId.current) ?? '',
    reset: () => {
      if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
    },
  }), []);

  const showError = () => setStatus('Verification could not load. Refresh the page to try again.');

  const renderCaptcha = () => {
    const captcha = window.grecaptcha;
    if (!captcha) {
      showError();
      return;
    }

    captcha.ready(() => {
      // Next Script calls onReady again when navigating back to this page.
      if (!containerRef.current?.isConnected || widgetId.current !== null) return;

      try {
        widgetId.current = captcha.render(containerRef.current, {
          sitekey: siteKey,
          callback: () => setStatus(''),
          'expired-callback': () => setStatus('Verification expired. Please check the box again.'),
          'error-callback': showError,
        });
        setStatus('');
      } catch {
        showError();
      }
    });
  };

  return (
    <div className="mt-5">
      <Script
        id="contact-recaptcha"
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={renderCaptcha}
        onError={showError}
      />
      <div ref={containerRef} />
      <p role="status" className="mt-2 text-sm text-slate-600">{status}</p>
    </div>
  );
}
