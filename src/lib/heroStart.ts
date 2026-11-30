/** Hero + loader photos from /public/images */
export const HERO_PHOTOS = [
  'john-gough-hiIa41IoVZs-unsplash',
  'kay-liedl-ZlJ6qFInqQE-unsplash',
  'greg-rosenke-8F47XWiUPrQ-unsplash',
  'benjamin-hassel-oh14CAfw6bw-unsplash',
] as const;

export type HeroPhoto = (typeof HERO_PHOTOS)[number];

export const heroSrc = (photo: HeroPhoto | string) => `/images/${photo}.webp`;
export const loaderSrc = (photo: HeroPhoto | string) => `/img/loader/${photo}.webp`;

export const pickHeroStart = (): HeroPhoto =>
  HERO_PHOTOS[Math.floor(Math.random() * HERO_PHOTOS.length)];

export const setHeroStart = (photo: HeroPhoto) => {
  if (typeof window === 'undefined') return;
  window.__heroStart = photo;
  try { sessionStorage.setItem('heroStart', photo); } catch { /* private mode */ }
};

const isHeroPhoto = (v: string | undefined | null): v is HeroPhoto =>
  !!v && (HERO_PHOTOS as readonly string[]).includes(v);

export const getHeroStart = (): HeroPhoto => {
  if (typeof window === 'undefined') return HERO_PHOTOS[0];
  if (isHeroPhoto(window.__heroStart)) return window.__heroStart;
  try {
    const s = sessionStorage.getItem('heroStart');
    if (isHeroPhoto(s)) return s;
  } catch { /* private mode */ }
  return HERO_PHOTOS[0];
};

export const heroStartIndex = (photos: { photo: string }[]) => {
  const start = getHeroStart();
  const i = photos.findIndex((s) => s.photo === start);
  return i >= 0 ? i : 0;
};
