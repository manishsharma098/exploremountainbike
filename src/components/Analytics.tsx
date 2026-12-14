'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { track } from '@/lib/analytics';

function textOf(el: Element | null | undefined) {
  return el?.textContent?.replace(/\s+/g, ' ').trim() || '';
}

function buttonLocation(el: Element) {
  if (el.closest('.mobile-menu')) return 'mobile_menu';
  if (el.closest('header.nav, .nav')) return 'header';
  if (el.closest('.footer')) return 'footer';
  if (el.closest('.phero-book, a.phero-book')) return 'trip_hero';
  if (el.closest('.trip-about')) return 'trip_details';
  if (el.closest('.price-band')) return 'trip_price';
  if (el.closest('.contact')) return 'contact';
  if (el.closest('.cta')) return 'home_cta';
  if (el.closest('.reviews')) return 'home_reviews';
  if (el.closest('.article')) return 'journal';
  if (el.closest('.dest-tour')) return 'destination_card';
  if (el.closest('.faq')) return 'faq';
  if (el.closest('.phero')) return 'hero';
  return 'page';
}

function tourNameFor(el: HTMLAnchorElement, kind: 'contact' | 'booking') {
  const cardTitle = textOf(el.closest('.dest-tour, .tcard')?.querySelector('.h-s'));
  if (cardTitle) return cardTitle;
  const heading = textOf(document.querySelector('h1'));
  if (kind === 'booking' && window.location.pathname.startsWith('/trips/') && heading) return heading;
  if (kind !== 'contact') return undefined;
  let dest = '';
  try {
    dest = new URL(el.getAttribute('href') || '', window.location.origin).searchParams.get('dest') || '';
  } catch {
    dest = '';
  }
  if (!dest) return undefined;
  if (window.location.pathname.startsWith('/destinations/') && heading) return heading;
  return dest;
}

function isContactHref(href: string) {
  if (href.startsWith('mailto:')) return true;
  try {
    const url = new URL(href, window.location.origin);
    return url.origin === window.location.origin && url.pathname === '/contact';
  } catch {
    return false;
  }
}

function isWhatsappHref(href: string) {
  if (href.startsWith('whatsapp:')) return true;
  try {
    const url = new URL(href, window.location.origin);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'wa.me' || host === 'api.whatsapp.com') return true;
    return (host === 'whatsapp.com' || host === 'web.whatsapp.com') && url.pathname.startsWith('/send');
  } catch {
    return false;
  }
}

/** Clicks only. Page views and confirmed form results are tracked separately. */
export default function Analytics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest('a');
      if (!(el instanceof HTMLAnchorElement)) return;
      const href = el.getAttribute('href') || '';
      if (!href || href.startsWith('#')) return;
      const button_location = buttonLocation(el);
      const link_url = el.href;

      if (isWhatsappHref(href)) {
        track('whatsapp_click', { button_location, link_url });
        return;
      }
      if (/^book this ride\b/i.test(textOf(el))) {
        track('booking_click', {
          button_location,
          link_url,
          tour_name: tourNameFor(el, 'booking'),
        });
        return;
      }
      if (isContactHref(href)) {
        track('contact_click', {
          button_location,
          link_url: href.startsWith('mailto:') ? href.split('?')[0] : link_url,
          tour_name: tourNameFor(el, 'contact'),
        });
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}

/**
 * One page_view per client-side route change.
 * The GTM Google tag already sends the landing page_view, so the first URL is not pushed again.
 */
export function PageViewTracker() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const sent = useRef<string | null>(null);
  const previousHref = useRef<string | undefined>(undefined);

  useEffect(() => {
    const page_path = search ? `${pathname}?${search}` : pathname;
    if (sent.current === page_path) return;
    let cancelled = false;
    const id = requestAnimationFrame(() => {
      if (cancelled || sent.current === page_path) return;
      const page_location = window.location.href;
      const page_referrer = previousHref.current || document.referrer || undefined;
      const landing = sent.current === null;
      sent.current = page_path;
      previousHref.current = page_location;
      if (landing) return;
      track('page_view', {
        page_path,
        page_location,
        page_title: document.title,
        page_referrer,
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
  }, [pathname, search]);

  return null;
}
