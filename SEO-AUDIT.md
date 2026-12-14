# SEO audit — Explore Mountain Bike

Audit date: 14 December 2026. Site: https://www.exploremountainbike.com/

This is the finding list from the codebase and the live catalogue in `src/data/live-tours.json`. Fixes that were then made are listed in `SEO-IMPLEMENTATION-REPORT.md`. Search volumes, keyword difficulty and live ranking positions were not available and are not invented here.

## How the site is built

- Next.js 14 App Router, `output: 'export'`. Pages are static HTML. There is no Node server in production.
- Hosting redirect: `worker/index.js` sends `exploremountainbike.com` to `https://www.exploremountainbike.com` with a single 301. Preferred host in code is `www`.
- Two inventories exist:
  - **Destination pages** (`/destinations/[slug]`): 10 Alpine places written in `src/lib/data.ts` (Zermatt through the Dolomites), with seasons, guides and short descriptions.
  - **Live tours** (`/trips` and `/trips/[slug]`): 186 operator tours in `live-tours.json`. Most have an empty country field. The named countries that do appear are mainly Italy, Spain, Greece and Viet Nam. City e-bike and bike tours (Rome, Barcelona, Athens, Venice and others) dominate. A search of city and title found no Dolomites, Zermatt, Interlaken, Grindelwald or Switzerland tours. One title matches Lucerne.
- Editorial trip objects in `TRIPS` (including Sella Ronda and the Matterhorn circuit) are not routed. `TripCard` is unused. Those slugs are not pages. Linking to them would 404.
- Journal: 9 notes. Before this work, every article rendered the same `POST_BODY`.
- Language: `lang="en"` only. No second language or country site, so hreflang does not apply.
- Analytics: Google Tag Manager `GTM-M5SX9Q7H` is installed. The container already sends GA4 hits to `G-WFSBKT9PML`. An older direct tag `G-6NZQEW43BG` was removed in the previous tracking change.

## What was already in place

- Unique titles and descriptions on the main templates, via `pageMeta`, with canonical paths.
- `metadataBase` set to the www origin.
- Google site verification meta tag.
- `robots.txt` allowed all crawlers and pointed at the www sitemap.
- A hand-built `sitemap.xml` included home, trips, experiences, journal, about, contact, live tour URLs, 10 destinations and 9 journal URLs.
- Organization and WebSite JSON-LD in the root layout.
- `TouristTrip` plus `Offer` on a live tour when the catalogue has a price and booking URL. Operator star ratings are shown in the page copy and were not marked up as this site’s own reviews.
- One H1 on the server HTML of the main templates. The homepage hero renders one H1 (desktop or mobile, not both at once).
- Image alts for the site’s own photos through `imgAlt`.
- Fonts are self-hosted. The LCP hero image on the homepage is preloaded.
- Trip filters on `/trips` are client state. They do not create extra URLs.
- `/contact?dest=` keeps the canonical at `/contact`.
- The contact form and booking clicks are tracked in the data layer. See the tracking section of the implementation report.

## Critical issues

1. **Journal duplicate content.** All nine articles shared one body. Titles and excerpts differed. That is a real duplicate-content problem.
2. **Destination pages could list the wrong tours.** Matching used the destination country. For the Dolomites that country is Italy, and the catalogue has many Italian city e-bike tours. Those are not Dolomites mountain bike trips. Switzerland and the high valleys have almost no matching live tours.
3. **Two products on one brand.** Alpine destination copy and the live operator catalogue answer different searches. A Dolomites query should land on `/destinations/dolomites`, not on a Rome e-bike URL. Nothing in the live catalogue currently ranks that query with a relevant tour.
4. **Sitemap was a static file.** It could drift from `live-tours.json` the next time tours are synced.
5. **Root layout canonical was `/`.** Pages that set their own canonical were fine. A route that forgot would inherit the homepage canonical. The 404 was a client component and could not send `noindex`.

## Missing or weak SEO

- Open Graph images were only guaranteed from the root layout. Twitter tags were only the card type.
- No `BreadcrumbList`. No `BlogPosting`. The visible FAQ on `/contact` had no `FAQPage` schema.
- No `/destinations` index. Breadcrumbs must not link to a URL that does not exist.
- Journal notes did not link to the destination pages they mention.
- Live tour card images used empty alt text.
- Journal listing title “Field Notes” and trips title “Mountain Bike Tours” sat close to the homepage head term.
- No author field exists. Inventing author bios would be false.
- No hreflang, and none should be added until a real translation exists.
- `instagram` in site data is `https://instagram.com`, not a profile. It must not go into Organization schema.

## Indexing

- Important URLs are real static pages and were already in the sitemap, including destinations and journal notes.
- Filter and search UI on `/trips` does not create indexable query URLs.
- `/contact?dest=` should stay canonicalised to `/contact` so destination enquiries are not a second contact URL.
- 404s should be `noindex`. Static export still returns the 404 page for unknown paths; confirm the host sends HTTP 404, not a soft 200. That check needs the live Cloudflare response and was not re-tested from outside this machine.
- Editorial `TRIPS` slugs are not pages. They must stay out of the sitemap.

## Content opportunities that match the business

Worth doing, because the pages already exist:

- Dolomites, Zermatt, Lauterbrunnen, Interlaken, Grindelwald, St. Moritz, Lucerne, Zurich, Ticino, Jungfrau: one page each, already written.
- Guided small-group weeks: About, FAQ and the journal note on choosing a guide.
- Live bookable tours: `/trips` and each tour URL, for city and e-bike intent, not for “Dolomites MTB” until the catalogue actually contains those tours.

Not worth a new URL yet:

- “Mountain bike trips near me” (depends on the searcher’s location).
- A luxury landing page. The site does not define a luxury product.
- Doorway pages for countries the catalogue only touches with unrelated city tours.
- Fifteen full trail guides. The Dolomites trail list cannot be written from the current inventory without inventing routes.

## Performance

- Images use `unoptimized: true` because static export has no image optimizer. That is a constraint, not a forgotten setting.
- Heavy client sections (hero WebGL, smooth scroll, trip browser) are intentional. Trip cards are still in the server HTML, so tour links are crawlable.
- GTM loads with `afterInteractive`.
- No Core Web Vitals field data was pulled from Search Console or CrUX. Lab scores are not claimed.

## Tracking

- GTM and GA4 IDs above are in the page.
- Custom events (`contact_click`, `booking_click`, `form_submit`, `form_success`, `tour_enquiry`, `whatsapp_click`) are pushed to `dataLayer`.
- There is no WhatsApp link, so `whatsapp_click` does not fire.
- `booking_click` is the outbound “Book this ride” click. It is not a paid booking.
- `tour_enquiry` and `form_success` fire only after Web3Forms returns success.
- Those custom events do not appear in GA4 until matching tags are created in the container and published. Page views already do, from the existing Google tag. Do not add a second page-view tag.
