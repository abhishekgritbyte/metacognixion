'use client';

// =============================================================================
// FILE: components/analytics/Analytics.tsx
// Analytics Integration - GA4, Meta Pixel, LinkedIn, Twitter, TikTok
// =============================================================================

import { useEffect, useCallback } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';

// -----------------------------------------------------------------------------
// CONFIGURATION
// -----------------------------------------------------------------------------

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const LINKEDIN_PARTNER_ID = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID;
const TWITTER_PIXEL_ID = process.env.NEXT_PUBLIC_TWITTER_PIXEL_ID;
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const VERCEL_ANALYTICS = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === 'true';

// -----------------------------------------------------------------------------
// TYPES
// -----------------------------------------------------------------------------

interface EventParams {
  action: string;
  category: string;
  label?: string;
  value?: number;
  [key: string]: string | number | undefined;
}

interface ConversionEvent {
  event_name: string;
  value?: number;
  currency?: string;
  transaction_id?: string;
}

// Extend window for all pixels
declare global {
  interface Window {
    gtag: (...args: unknown[]) => void;
    dataLayer: unknown[];
    fbq: (...args: unknown[]) => void;
    _fbq: unknown;
    lintrk: (...args: unknown[]) => void;
    _linkedin_data_partner_ids: string[];
    twq: (...args: unknown[]) => void;
    ttq: {
      load: (id: string) => void;
      page: () => void;
      track: (event: string, data?: object) => void;
      identify: (data: object) => void;
    };
  }
}

// -----------------------------------------------------------------------------
// GOOGLE ANALYTICS 4
// -----------------------------------------------------------------------------

export function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    
    window.gtag?.('config', GA_MEASUREMENT_ID, {
      page_path: url,
    });
  }, [pathname, searchParams]);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              anonymize_ip: true,
              cookie_flags: 'SameSite=None;Secure'
            });
            ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}');` : ''}
          `,
        }}
      />
    </>
  );
}

// -----------------------------------------------------------------------------
// META (FACEBOOK) PIXEL
// -----------------------------------------------------------------------------

export function MetaPixel() {
  const pathname = usePathname();

  useEffect(() => {
    if (!META_PIXEL_ID || typeof window === 'undefined') return;
    window.fbq?.('track', 'PageView');
  }, [pathname]);

  if (!META_PIXEL_ID) return null;

  return (
    <>
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}

// -----------------------------------------------------------------------------
// LINKEDIN INSIGHT TAG
// -----------------------------------------------------------------------------

export function LinkedInPixel() {
  const pathname = usePathname();

  useEffect(() => {
    if (!LINKEDIN_PARTNER_ID || typeof window === 'undefined') return;
    window.lintrk?.('track', { conversion_id: LINKEDIN_PARTNER_ID });
  }, [pathname]);

  if (!LINKEDIN_PARTNER_ID) return null;

  return (
    <>
      <Script
        id="linkedin-pixel"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            _linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
            window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
            window._linkedin_data_partner_ids.push(_linkedin_partner_id);
            (function(l) {
              if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
              window.lintrk.q=[]}
              var s = document.getElementsByTagName("script")[0];
              var b = document.createElement("script");
              b.type = "text/javascript";b.async = true;
              b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
              s.parentNode.insertBefore(b, s);})(window.lintrk);
          `,
        }}
      />
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          alt=""
          src={`https://px.ads.linkedin.com/collect/?pid=${LINKEDIN_PARTNER_ID}&fmt=gif`}
        />
      </noscript>
    </>
  );
}

// -----------------------------------------------------------------------------
// TWITTER (X) PIXEL
// -----------------------------------------------------------------------------

export function TwitterPixel() {
  const pathname = usePathname();

  useEffect(() => {
    if (!TWITTER_PIXEL_ID || typeof window === 'undefined') return;
    window.twq?.('track', 'PageView');
  }, [pathname]);

  if (!TWITTER_PIXEL_ID) return null;

  return (
    <Script
      id="twitter-pixel"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          !function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
          },s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
          a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
          twq('config','${TWITTER_PIXEL_ID}');
          twq('track', 'PageView');
        `,
      }}
    />
  );
}

// -----------------------------------------------------------------------------
// TIKTOK PIXEL
// -----------------------------------------------------------------------------

export function TikTokPixel() {
  const pathname = usePathname();

  useEffect(() => {
    if (!TIKTOK_PIXEL_ID || typeof window === 'undefined') return;
    window.ttq?.page();
  }, [pathname]);

  if (!TIKTOK_PIXEL_ID) return null;

  return (
    <Script
      id="tiktok-pixel"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `
          !function (w, d, t) {
            w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
            ttq.load('${TIKTOK_PIXEL_ID}');
            ttq.page();
          }(window, document, 'ttq');
        `,
      }}
    />
  );
}

// -----------------------------------------------------------------------------
// EVENT TRACKING HOOKS
// -----------------------------------------------------------------------------

export function useAnalytics() {
  // Track custom event across ALL pixels
  const trackEvent = useCallback((params: EventParams) => {
    if (typeof window === 'undefined') return;

    // GA4
    window.gtag?.('event', params.action, {
      event_category: params.category,
      event_label: params.label,
      value: params.value,
      ...params,
    });

    // Meta Pixel - map to FB standard events
    if (window.fbq) {
      const fbEventMap: Record<string, string> = {
        'form_submit_success': 'Lead',
        'cta_click': 'ViewContent',
        'page_view': 'PageView',
      };
      const fbEvent = fbEventMap[params.action] || 'CustomEvent';
      window.fbq('trackCustom', fbEvent, {
        content_name: params.label,
        content_category: params.category,
        value: params.value,
      });
    }

    // LinkedIn
    window.lintrk?.('track', { conversion_id: params.action });

    // Twitter
    window.twq?.('track', params.action, {
      content_name: params.label,
      value: params.value,
    });

    // TikTok
    window.ttq?.track(params.action, {
      content_name: params.label,
      value: params.value,
    });

    // Console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics Event - All Pixels]', params);
    }
  }, []);

  // Track conversion across ALL pixels
  const trackConversion = useCallback((event: ConversionEvent) => {
    if (typeof window === 'undefined') return;

    // GA4
    window.gtag?.('event', 'conversion', {
      send_to: `${GA_MEASUREMENT_ID}/${event.event_name}`,
      value: event.value,
      currency: event.currency || 'USD',
      transaction_id: event.transaction_id,
    });

    // Google Ads conversion
    if (GOOGLE_ADS_ID) {
      window.gtag?.('event', 'conversion', {
        send_to: `${GOOGLE_ADS_ID}/${event.event_name}`,
        value: event.value,
        currency: event.currency || 'USD',
      });
    }

    // Meta Pixel - Lead event
    window.fbq?.('track', 'Lead', {
      value: event.value,
      currency: event.currency || 'USD',
    });

    // LinkedIn conversion
    window.lintrk?.('track', { conversion_id: event.event_name });

    // Twitter conversion
    window.twq?.('track', 'tw-conversion', {
      value: event.value,
      currency: event.currency || 'USD',
    });

    // TikTok conversion
    window.ttq?.track('SubmitForm', {
      value: event.value,
      currency: event.currency || 'USD',
    });

    if (process.env.NODE_ENV === 'development') {
      console.log('[Conversion Event - All Pixels]', event);
    }
  }, []);

  // Track form submission across ALL pixels
  const trackFormSubmission = useCallback((formName: string, success: boolean) => {
    if (typeof window === 'undefined') return;

    // Track event
    trackEvent({
      action: success ? 'form_submit_success' : 'form_submit_error',
      category: 'Form',
      label: formName,
    });

    if (success) {
      // GA4 conversion
      trackConversion({
        event_name: `${formName}_submission`,
      });

      // Meta Pixel - Lead
      window.fbq?.('track', 'Lead', {
        content_name: formName,
      });

      // Meta Pixel - CompleteRegistration for contact forms
      if (formName.includes('contact')) {
        window.fbq?.('track', 'CompleteRegistration', {
          content_name: formName,
        });
      }

      // TikTok
      window.ttq?.track('SubmitForm', {
        content_name: formName,
      });

      // Twitter
      window.twq?.('track', 'Lead', {
        content_name: formName,
      });
    }
  }, [trackEvent, trackConversion]);

  // Track CTA click
  const trackCtaClick = useCallback((ctaName: string, destination: string) => {
    if (typeof window === 'undefined') return;

    trackEvent({
      action: 'cta_click',
      category: 'CTA',
      label: ctaName,
      destination,
    });

    // Meta - ViewContent
    window.fbq?.('track', 'ViewContent', {
      content_name: ctaName,
    });

    // TikTok - ClickButton
    window.ttq?.track('ClickButton', {
      content_name: ctaName,
    });
  }, [trackEvent]);

  // Track page section view
  const trackSectionView = useCallback((sectionName: string) => {
    trackEvent({
      action: 'section_view',
      category: 'Engagement',
      label: sectionName,
    });
  }, [trackEvent]);

  // Track outbound link
  const trackOutboundLink = useCallback((url: string) => {
    trackEvent({
      action: 'outbound_click',
      category: 'Outbound',
      label: url,
    });
  }, [trackEvent]);

  // Track phone call click
  const trackPhoneClick = useCallback((phoneNumber: string) => {
    if (typeof window === 'undefined') return;

    trackEvent({
      action: 'phone_click',
      category: 'Contact',
      label: phoneNumber,
    });

    // Meta - Contact
    window.fbq?.('track', 'Contact', {
      content_name: phoneNumber,
    });

    // TikTok
    window.ttq?.track('Contact', {
      content_name: phoneNumber,
    });
  }, [trackEvent]);

  // Track email click
  const trackEmailClick = useCallback((email: string) => {
    if (typeof window === 'undefined') return;

    trackEvent({
      action: 'email_click',
      category: 'Contact',
      label: email,
    });

    // Meta - Contact
    window.fbq?.('track', 'Contact', {
      content_name: email,
    });
  }, [trackEvent]);

  // Track service interest (for remarketing)
  const trackServiceInterest = useCallback((serviceName: string) => {
    if (typeof window === 'undefined') return;

    trackEvent({
      action: 'service_interest',
      category: 'Interest',
      label: serviceName,
    });

    // Meta - ViewContent for retargeting
    window.fbq?.('track', 'ViewContent', {
      content_type: 'service',
      content_name: serviceName,
    });

    // TikTok
    window.ttq?.track('ViewContent', {
      content_type: 'service',
      content_name: serviceName,
    });
  }, [trackEvent]);

  return {
    trackEvent,
    trackConversion,
    trackFormSubmission,
    trackCtaClick,
    trackSectionView,
    trackOutboundLink,
    trackPhoneClick,
    trackEmailClick,
    trackServiceInterest,
  };
}

// -----------------------------------------------------------------------------
// SCROLL DEPTH TRACKING
// -----------------------------------------------------------------------------

export function useScrollDepthTracking() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const depths = [25, 50, 75, 100];
    const tracked = new Set<number>();

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((scrollTop / docHeight) * 100);

      depths.forEach((depth) => {
        if (scrollPercent >= depth && !tracked.has(depth)) {
          tracked.add(depth);
          window.gtag?.('event', 'scroll_depth', {
            event_category: 'Engagement',
            event_label: `${depth}%`,
            value: depth,
          });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
}

// -----------------------------------------------------------------------------
// TIME ON PAGE TRACKING
// -----------------------------------------------------------------------------

export function useTimeOnPageTracking() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const startTime = Date.now();
    const intervals = [30, 60, 120, 300]; // seconds
    const tracked = new Set<number>();

    const checkTime = () => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      
      intervals.forEach((interval) => {
        if (elapsed >= interval && !tracked.has(interval)) {
          tracked.add(interval);
          window.gtag?.('event', 'time_on_page', {
            event_category: 'Engagement',
            event_label: `${interval}s`,
            value: interval,
          });
        }
      });
    };

    const timer = setInterval(checkTime, 5000);
    return () => clearInterval(timer);
  }, []);
}

// -----------------------------------------------------------------------------
// ERROR BOUNDARY TRACKING
// -----------------------------------------------------------------------------

export function trackError(error: Error, errorInfo?: React.ErrorInfo) {
  if (typeof window === 'undefined') return;

  window.gtag?.('event', 'exception', {
    description: error.message,
    fatal: false,
    error_stack: error.stack,
    component_stack: errorInfo?.componentStack,
  });

  // Also log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('[Analytics Error]', error, errorInfo);
  }
}

// -----------------------------------------------------------------------------
// ANALYTICS PROVIDER - ALL PIXELS
// -----------------------------------------------------------------------------

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  useScrollDepthTracking();
  useTimeOnPageTracking();

  return (
    <>
      {/* Google Analytics 4 */}
      <GoogleAnalytics />
      
      {/* Meta (Facebook) Pixel */}
      <MetaPixel />
      
      {/* LinkedIn Insight Tag */}
      <LinkedInPixel />
      
      {/* Twitter (X) Pixel */}
      <TwitterPixel />
      
      {/* TikTok Pixel */}
      <TikTokPixel />
      
      {children}
    </>
  );
}

export default AnalyticsProvider;
