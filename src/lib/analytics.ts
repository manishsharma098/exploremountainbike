/** Public container and measurement IDs. Overridable at build time; not secrets. */
const GTM_FALLBACK = 'GTM-M5SX9Q7H';
const GA_FALLBACK = 'G-WFSBKT9PML';

function pickId(value: string | undefined, pattern: RegExp, fallback: string) {
  const id = value?.trim();
  return id && pattern.test(id) ? id : fallback;
}

export const GTM_ID = pickId(process.env.NEXT_PUBLIC_GTM_ID, /^GTM-[A-Z0-9]+$/, GTM_FALLBACK);
export const GA_MEASUREMENT_ID = pickId(
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  /^G-[A-Z0-9]+$/,
  GA_FALLBACK,
);

export type TrackParams = {
  page_path?: string;
  page_location?: string;
  page_title?: string;
  page_referrer?: string;
  tour_name?: string;
  button_location?: string;
  link_url?: string;
  form_name?: string;
};

const OPTIONAL_KEYS = ['page_referrer', 'tour_name', 'button_location', 'link_url', 'form_name'] as const;

/** Push one analytics event. GA4 is sent by the GTM container, not a second gtag snippet. */
export function track(event: string, params: TrackParams = {}) {
  if (typeof window === 'undefined') return;
  const page_path = params.page_path || `${window.location.pathname}${window.location.search}`;
  const page_location = params.page_location || window.location.href;
  const payload: Record<string, unknown> = {
    event,
    page_path,
    page_location,
    page_title: params.page_title || document.title || undefined,
  };
  for (const key of OPTIONAL_KEYS) {
    const value = params[key]?.trim();
    payload[key] = value || undefined;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}
