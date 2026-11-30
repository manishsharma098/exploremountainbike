/** Home fly-hero slides — the 4 main shots. */
export const HERO_PHOTOS = [
  'dz2vmf907cjewzkgzxnx',
  'gmomfi44gz39qw1a2ejy',
  's2s5nlxvw2wb5ume1vfb',
  'scviyrgei5csln0w0dya',
] as const;

/** Extra shots for the first-visit loader (ends on a HERO_PHOTOS frame). */
export const LOADER_PHOTOS = [
  'c8bzu3k0vrrodrn8np9s',
  'hfzb0nzafi6ejjyboqhk',
  'itoshnv6zahbwgoihuoy',
  'y18ivquydgybak5de1pm',
] as const;

export type HeroPhoto = (typeof HERO_PHOTOS)[number];
export type LoaderPhoto = (typeof LOADER_PHOTOS)[number] | HeroPhoto;

export const heroSrc = (photo: string) => `/images/${photo}.webp`;
export const loaderSrc = (photo: string) => `/img/loader/${photo}.webp`;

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
