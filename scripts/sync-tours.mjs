/**
 * Pull bike tours from Horizon and write src/data/live-tours.json.
 * Reads HORIZON_API_KEY from the environment or from .env. The key is never written to the JSON.
 *
 *   node scripts/sync-tours.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

function loadDotEnv() {
  try {
    const text = readFileSync(new URL('../.env', import.meta.url), 'utf8');
    for (const line of text.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq < 1) continue;
      const name = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (!process.env[name]) process.env[name] = value;
    }
  } catch {
    // .env is optional when HORIZON_API_KEY is already exported.
  }
}

loadDotEnv();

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
