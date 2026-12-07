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
