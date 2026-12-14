/** One host only. Search Console is on www; apex 301s here via the Cloudflare worker. */
export const SITE_URL = 'https://www.exploremountainbike.com';

export const SITE_NAME = 'Explore Mountain Bike';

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

export const publishedIso = (label: string) => {
  const d = new Date(label);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
};
