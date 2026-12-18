'use client';

import Script from 'next/script';
import { useEffect } from 'react';

/**
 * Google Analytics 4 and Microsoft Clarity, loaded only when their IDs are set in the
 * hosting environment (NEXT_PUBLIC_GA_ID = "G-XXXXXXX", NEXT_PUBLIC_CLARITY_ID). Nothing
 * loads and nothing is tracked until then. Public pages only (admin is excluded by layout).
 *
 * Consent: Google Consent Mode v2 defaults to "denied" for visitors in the EEA, UK and
 * Switzerland (cookieless pings only) and to granted elsewhere; ad storage is always denied.
 * Add a consent banner before relying on EEA/UK analytics data.
 *
 * Lead actions are sent as GA4 events: whatsapp_click, email_click, phone_click, form_submit.
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();

const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL',
  'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

type Gtag = (...args: unknown[]) => void;

export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const send = (name: string, params: Record<string, string>) => {
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (gtag) gtag('event', name, { ...params, page_path: window.location.pathname });
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) send('whatsapp_click', { link_url: href.split('?')[0] });
      else if (href.startsWith('mailto:')) send('email_click', { link_url: href.replace(/\?.*/, '') });
      else if (href.startsWith('tel:')) send('phone_click', { link_url: href });
    };
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement | null;
      if (form?.tagName === 'FORM') send('form_submit', { form_id: form.id || form.getAttribute('name') || 'form' });
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('submit', onSubmit, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('submit', onSubmit, true);
    };
  }, []);

  return (
    <>
      {GA_ID && (
        <>
          <Script id="ga-consent" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)}});
gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`} strategy="afterInteractive" />
        </>
      )}
      {CLARITY_ID && (
        <Script id="clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(CLARITY_ID)});`}
        </Script>
      )}
    </>
  );
}
