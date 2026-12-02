/** Home fly-hero slides — the 4 main shots. */
export const HERO_PHOTOS = [
  'dz2vmf907cjewzkgzxnx',
  'gmomfi44gz39qw1a2ejy',
  's2s5nlxvw2wb5ume1vfb',
  'scviyrgei5csln0w0dya',
] as const;

export type HeroPhoto = (typeof HERO_PHOTOS)[number];

/** Stable default for SSR / preload (first slide). */
export const DEFAULT_HERO = HERO_PHOTOS[0];

export const heroSrc = (photo: string) => `/images/${photo}.webp`;
export const heroSrc828 = (photo: string) => `/img/hero/${photo}-828.webp`;
export const heroSrc1080 = (photo: string) => `/img/hero/${photo}-1080.webp`;

/** Responsive srcset for the CSS/SSR hero (static export — no runtime optimizer). */
export const heroSrcSet = (photo: string) =>
  `${heroSrc828(photo)} 828w, ${heroSrc1080(photo)} 1080w, ${heroSrc(photo)} 1400w`;

export const HERO_SIZES = '100vw';

const isHeroPhoto = (v: string | undefined | null): v is HeroPhoto =>
  !!v && (HERO_PHOTOS as readonly string[]).includes(v);

export const getHeroStart = (): HeroPhoto => {
  if (typeof window === 'undefined') return DEFAULT_HERO;
  if (isHeroPhoto(window.__heroStart)) return window.__heroStart;
  try {
    const s = sessionStorage.getItem('heroStart');
    if (isHeroPhoto(s)) return s;
  } catch { /* private mode */ }
  return DEFAULT_HERO;
};

export const heroStartIndex = (photos: { photo: string }[]) => {
  const start = getHeroStart();
  const i = photos.findIndex((s) => s.photo === start);
  return i >= 0 ? i : 0;
};
