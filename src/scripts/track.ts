/**
 * One tracking call → GA4, Google Ads, Meta Pixel and Plausible
 * (whichever are configured in site.ts). Safe no-op when none are.
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    plausible?: (event: string, opts?: { props?: Params }) => void;
    __NOS_CFG?: { adsId?: string; adsLeadLabel?: string };
    dataLayer?: unknown[];
  }
}

const META_STANDARD: Record<string, string> = {
  generate_lead: 'Lead',
  book_cta_click: 'Contact',
};

export function track(event: string, params: Params = {}) {
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ''));
  try {
    window.gtag?.('event', event, clean);
    window.plausible?.(event, { props: clean });
    if (window.fbq) {
      const std = META_STANDARD[event];
      std ? window.fbq('track', std, clean) : window.fbq('trackCustom', event, clean);
    }
    // Keep a dataLayer entry too, for GTM users.
    (window.dataLayer = window.dataLayer || []).push({ event, ...clean });
  } catch {
    /* analytics must never break the page */
  }
}

/** Booking email clicked: the primary conversion. */
export function trackLead(params: Params) {
  track('generate_lead', { ...params, currency: 'USD' });
  const cfg = window.__NOS_CFG;
  if (cfg?.adsId && cfg.adsLeadLabel) {
    window.gtag?.('event', 'conversion', { send_to: `${cfg.adsId}/${cfg.adsLeadLabel}` });
  }
}

/** Declarative tracking: <a data-track="music_click" data-track-platform="spotify"> */
export function bindDeclarativeTracking() {
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as HTMLElement)?.closest<HTMLElement>('[data-track], a[href^="http"]');
      if (!el) return;
      const name = el.dataset.track;
      const params: Params = {};
      for (const [k, v] of Object.entries(el.dataset)) {
        if (k.startsWith('track') && k !== 'track') {
          params[k.slice(5).replace(/^./, (c) => c.toLowerCase())] = v;
        }
      }
      if (name) track(name, params);
      else if (el instanceof HTMLAnchorElement && el.host !== location.host) {
        track('outbound_click', { url: el.href });
      }
    },
    { capture: true }
  );
}
