/** One host only. Search Console is on www; apex 301s here via the Cloudflare worker. */
export const SITE_URL = 'https://www.exploremountainbike.com';

export const SITE_NAME = 'Explore Mountain Bike';

export const SITE_DESCRIPTION = 'Book mountain bike tours and cycling adventures in the Alps and the Dolomites. Gravel, road and bikepacking holidays, with live prices and small guided groups.';

const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 400,
  alt: SITE_NAME,
};

type OgImage = { url: string; alt?: string; width?: number; height?: number };

export const pageMeta = (path: string, title: string, description: string, image?: OgImage) => {
  const img = image?.url
    ? {
        url: image.url,
        alt: image.alt || title,
        ...(image.width ? { width: image.width } : {}),
        ...(image.height ? { height: image.height } : {}),
      }
    : OG_IMAGE;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website' as const,
      images: [img],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
      images: [img.url],
    },
  };
};

export const absoluteUrl = (path: string) => (path === '/' ? SITE_URL : `${SITE_URL}${path}`);

export const crumbList = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

/** Calendar date in local time, so a label like "December 15, 2026" does not shift a day in ISO. */
export const publishedIso = (label: string) => {
  const d = new Date(label);
  if (Number.isNaN(d.getTime())) return undefined;
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};
