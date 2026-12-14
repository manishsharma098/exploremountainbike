import type { MetadataRoute } from 'next';
import { BLOGS } from '@/data/blogs';
import { DESTS } from '@/lib/data';
import { LIVE_TOURS } from '@/lib/liveTours';
import { SITE_URL, absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    { path: '/trips', priority: 0.9 },
    { path: '/experiences', priority: 0.8 },
    { path: '/journal', priority: 0.7 },
    { path: '/about', priority: 0.6 },
    { path: '/contact', priority: 0.6 },
    ...DESTS.map((d) => ({ path: `/destinations/${d.slug}`, priority: d.slug === 'dolomites' ? 0.9 : 0.8 })),
    ...BLOGS.map((p) => ({ path: `/journal/${p.slug}`, priority: 0.5 })),
    ...LIVE_TOURS.map((t) => ({ path: `/trips/${t.slug}`, priority: 0.6 })),
  ];

  return entries.map(({ path, priority }) => ({
    url: path === '/' ? SITE_URL : absoluteUrl(path),
    priority,
  }));
}
