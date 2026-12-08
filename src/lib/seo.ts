/** One host only. Search Console is on www; apex 301s here via public/_redirects. */
export const SITE_URL = 'https://www.exploremountainbike.com';

export const SITE_NAME = 'Explore Mountain Bike';

export const pageMeta = (path: string, title: string, description: string) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    siteName: SITE_NAME,
    type: 'website' as const,
  },
});
