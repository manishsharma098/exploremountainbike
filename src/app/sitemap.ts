import type { MetadataRoute } from 'next';
import { BLOGS } from '@/data/blogs';
import { DESTS } from '@/lib/data';
import { LIVE_TOURS } from '@/lib/liveTours';
import { SITE_URL, absoluteUrl, publishedIso } from '@/lib/seo';

const PILLARS = new Set([
  'dolomites-cycling-tour-guide',
  'mountain-biking-in-the-italian-dolomites',
  'best-mountain-bike-adventures-in-europe',
  'how-to-plan-a-mountain-bike-holiday-in-italy',
  'best-time-to-cycle-the-dolomites',
  'how-to-choose-a-mountain-bike-retreat',
  'guided-or-self-guided-mountain-bike-tours',
  'beginners-guide-to-mountain-biking-holidays',
  'how-to-choose-a-mountain-bike-trip',
  'why-the-dolomites-are-a-cycling-destination',
  'before-you-mountain-bike-the-dolomites',
  'what-we-pack-for-ten-days-on-the-trail',
  'dolomites-or-the-swiss-alps',
  'best-time-to-mountain-bike-in-the-alps',
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1 },
    { url: absoluteUrl('/trips'), priority: 0.8 },
    { url: absoluteUrl('/experiences'), priority: 0.7 },
    { url: absoluteUrl('/blog'), priority: 0.8 },
    { url: absoluteUrl('/about'), priority: 0.5 },
    { url: absoluteUrl('/contact'), priority: 0.5 },
    ...DESTS.map((d) => ({
      url: absoluteUrl(`/destinations/${d.slug}`),
      priority: d.slug === 'dolomites' ? 0.9 : 0.7,
    })),
    ...BLOGS.map((post) => {
      const date = publishedIso(post.updated || post.date);
      return {
        url: absoluteUrl(`/blog/${post.slug}`),
        priority: PILLARS.has(post.slug) ? 0.7 : 0.4,
        ...(date ? { lastModified: date } : {}),
      };
    }),
    ...LIVE_TOURS.map((t) => ({
      url: absoluteUrl(`/trips/${t.slug}`),
      priority: 0.5,
    })),
  ];
  return pages;
}
