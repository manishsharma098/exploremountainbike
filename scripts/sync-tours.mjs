/**
 * Pull bike tours from Horizon and write src/data/live-tours.json.
 * Key stays in the environment — never written to the JSON.
 *
 *   HORIZON_API_KEY=... node scripts/sync-tours.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';

const key = process.env.HORIZON_API_KEY;
if (!key) {
  console.error('Set HORIZON_API_KEY');
  process.exit(1);
}

const BIKE = /\b(bikes?|biking|bicycle|cycling|cycles?|mtb|e-?bikes?)\b/i;
const SKIP = /\b(quad|camel|buggy|atv|boat|snorkel|dune buggy)\b/i;

async function search(params) {
  const url = new URL('https://api.horizonunity.com/api/public/traveller/v1/tours/search');
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { apikey: key, Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function allFor(category) {
  const items = [];
  for (let page = 1; page <= 12; page++) {
    const data = await search({ category, limit: 50, page });
    items.push(...(data.items || []));
    if (!data.has_more) break;
  }
  return items;
}

const raw = [...(await allFor('MOUNTAIN_BIKE')), ...(await allFor('BIKE_TOUR'))];
const seen = new Set();
const tours = [];

for (const t of raw) {
  if (!t?.tour_id || seen.has(t.tour_id)) continue;
  const title = t.title || '';
  if (!BIKE.test(title) || SKIP.test(title)) continue;
  seen.add(t.tour_id);
  const base = (t.canonical_slug || t.link_id || t.tour_id).toString();
  tours.push({
    slug: base,
    linkId: t.link_id,
    title: t.title,
    city: t.city || '',
    country: t.country || '',
    price: typeof t.from_price === 'number' ? t.from_price : null,
    currency: t.currency || 'EUR',
    image: t.image_url || '',
    duration: t.duration || '',
    rating: typeof t.rating === 'number' ? t.rating : null,
    reviews: typeof t.review_count === 'number' ? t.review_count : 0,
    bookUrl: t.full_url || '',
    categories: Array.isArray(t.categories) ? t.categories : [],
  });
}

tours.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));

const used = new Set();
for (const t of tours) {
  let slug = t.slug;
  if (used.has(slug)) slug = `${t.slug}-${t.linkId}`;
  used.add(slug);
  t.slug = slug;
}

const out = tours.slice(0, 240);
mkdirSync('src/data', { recursive: true });
writeFileSync('src/data/live-tours.json', JSON.stringify(out, null, 2) + '\n');
console.log(`Wrote ${out.length} tours (${tours.length} matched)`);
