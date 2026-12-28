import raw from '@/data/live-tours.json';

export type LiveTour = {
  slug: string;
  linkId: string;
  title: string;
  city: string;
  country: string;
  price: number | null;
  currency: string;
  image: string;
  duration: string;
  rating: number | null;
  reviews: number;
  bookUrl: string;
  categories: string[];
};

export const LIVE_TOURS = raw as LiveTour[];

export const liveBySlug = (slug: string) => LIVE_TOURS.find((t) => t.slug === slug);

/** Keep catalogue titles, and add the booking code only when two tours share a title. */
export const liveSeoTitle = (t: LiveTour) => {
  const title = displayTitle(t.title);
  const clash = LIVE_TOURS.some((other) => other.slug !== t.slug && displayTitle(other.title) === title);
  return clash && t.linkId ? `${title} (${t.linkId})` : title;
};

/** Catalogue titles often arrive in all caps. */
export const displayTitle = (title: string) => {
  const letters = title.replace(/[^A-Za-z]/g, '');
  const upper = letters.replace(/[^A-Z]/g, '').length;
  if (letters.length > 6 && upper / letters.length > 0.6) {
    return title.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
  }
  return title.trim();
};

export const livePlace = (t: LiveTour) => [t.city, t.country].filter(Boolean).join(', ') || 'Cycling';

const CAT_LABEL: Record<string, string> = {
  MOUNTAIN_BIKE: 'Mountain bike',
  EBIKE_TOUR: 'E-bike',
  BIKE_TOUR: 'Bike tour',
  CULTURAL_AND_THEME_TOURS: 'Culture',
  LUXURY_AND_SPECIAL_OCCASIONS: 'Special occasion',
  MULTI_DAY: 'Multi-day',
};

export const liveCategoryLabels = (t: LiveTour) => {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const c of t.categories) {
    const key = c.toUpperCase();
    const label = CAT_LABEL[key] || key.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, (m) => m.toUpperCase());
    if (seen.has(label)) continue;
    seen.add(label);
    out.push(label);
  }
  return out.slice(0, 4);
};

export const liveMoney = (t: LiveTour) => {
  if (t.price == null) return '';
  try {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: t.currency || 'EUR',
      maximumFractionDigits: t.price % 1 === 0 ? 0 : 2,
    }).format(t.price);
  } catch {
    return `${t.currency} ${t.price}`;
  }
};

/** Home trail map: one stop per city from live catalogue. */
export type TrailStop = {
  name: string;
  day: number;
  /** Chart height — uses tour price when available. */
  alt: number;
  img: string;
  title: string;
  slug: string;
  priceLabel: string;
  duration: string;
};

export const TRAIL_STOPS: TrailStop[] = (() => {
  const prefer = (t: LiveTour) => {
    const cats = t.categories.map((c) => c.toUpperCase());
    const title = t.title.toLowerCase();
    return cats.includes('MOUNTAIN_BIKE') || /\b(mtb|mountain\s*bike|e-?bike|bike)\b/i.test(title);
  };
  const out: TrailStop[] = [];
  const seen = new Set<string>();
  const push = (t: LiveTour) => {
    const city = (t.city || '').trim();
    if (!city || !t.image || !t.slug) return;
    const key = city.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    out.push({
      name: city,
      day: out.length + 1,
      alt: Math.max(1, Math.round(t.price ?? 80 + out.length * 40)),
      img: t.image,
      title: displayTitle(t.title),
      slug: t.slug,
      priceLabel: liveMoney(t) || t.duration || 'Book',
      duration: t.duration || '',
    });
  };
  LIVE_TOURS.filter(prefer).forEach(push);
  if (out.length < 6) LIVE_TOURS.forEach(push);
  return out.slice(0, 6);
})();

export const TOUR_FILTERS = [
  { id: 'all', label: 'All rides' },
  { id: 'mtb', label: 'Mountain bike' },
  { id: 'ebike', label: 'E-bike' },
  { id: 'city', label: 'City & road' },
  { id: 'multi', label: 'Multi-day' },
] as const;

export type TourFilterId = (typeof TOUR_FILTERS)[number]['id'];

export const tourMatchesFilter = (t: LiveTour, id: TourFilterId) => {
  if (id === 'all') return true;
  const cats = t.categories.map((c) => c.toUpperCase());
  const title = t.title.toLowerCase();
  const days = /\b\d+\s*days?\b/i.test(t.duration || '') || /\b\d+\s*days?\b/i.test(title);
  if (id === 'mtb') return cats.includes('MOUNTAIN_BIKE') || /\b(mtb|mountain\s*bike)\b/i.test(title);
  if (id === 'ebike') return cats.includes('EBIKE_TOUR') || /\be-?bikes?\b/i.test(title);
  if (id === 'city') {
    return (
      cats.includes('BIKE_TOUR') &&
      !cats.includes('MOUNTAIN_BIKE') &&
      !/\b(mtb|mountain\s*bike|e-?bike)\b/i.test(title)
    ) || /\b(city|road|urban)\b/i.test(title);
  }
  if (id === 'multi') return days || cats.some((c) => c.includes('MULTI'));
  return true;
};
