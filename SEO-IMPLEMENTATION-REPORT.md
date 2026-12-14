# SEO implementation report — 14 December 2026

## Completed

- Removed the sitewide canonical of `/` from the root layout. Each real page still sets its own canonical through `pageMeta`.
- Open Graph and Twitter tags now include a title, description and image on those pages. Live tours use their catalogue image when one exists. Other pages use `/og.png`.
- `WebSite` JSON-LD sets `inLanguage` to `en`. No hreflang was added. There is only an English site.
- `BlogPosting` and `BreadcrumbList` JSON-LD on journal articles. `BreadcrumbList` on journal, destinations and live tours. Breadcrumbs do not point at `/destinations`, because that index does not exist.
- `FAQPage` JSON-LD on `/contact`, using the FAQ already visible on the page.
- Live tour schema stays `TouristTrip` with `Offer` only when the catalogue has a price and booking URL. Operator ratings were not copied into review markup.
- 404 page sends `noindex`. The layout and copy are unchanged.
- Sitemap and robots are generated from the pages, destinations, published journal notes and live tours (`src/app/sitemap.ts`, `src/app/robots.ts`). The old hand-written `public/sitemap.xml` and `public/robots.txt` were removed so they cannot drift.
- Robots allow the whole site and advertise `https://www.exploremountainbike.com/sitemap.xml`. Apex to www remains a single 301 in `worker/index.js`.
- Journal articles no longer share one body. Each note has its own copy, a date element, and links to the destination pages it is actually about. Destination pages list those notes.
- Destination “live tours” matching no longer uses a whole country. The Dolomites page will not fill itself with Rome and Puglia e-bike tours. If no catalogue tour names that place, the existing empty state remains.
- Tour card images use the tour title as alt text.
- Titles that were competing or vague were adjusted in metadata only: journal listing, about, and the live trips index. Visible H1s were left as designed.
- Trip filters stay in client state, so they do not create extra indexable URLs. `/contact?dest=` still canonicalises to `/contact`.
- Journal maintenance: `draft: true` keeps a post off the site and out of the sitemap. No CMS was added.
- Three unpublished drafts and a 15-topic calendar are in `content/journal-drafts/` and `SEO-CONTENT-PLAN.md`.
- Keyword map, audit and backlink plan are the other SEO documents in the project root.
- Environment variables now live in one gitignored `.env`. `.env.local` and `.env.example` were removed. `scripts/sync-tours.mjs` reads `HORIZON_API_KEY` from that file.
- Typecheck passed after these changes.

## Partially completed

- **Journal length.** The nine live notes are unique, but they are short. They repeat published facts instead of adding trail logs, prices or hut names the site does not have.
- **Dolomites commercial page.** `/destinations/dolomites` is the correct URL for those queries. It still has no live bookable Dolomites tour. The empty state asks the visitor to plan a private week. That is honest. It is not a full trail guide.
- **Core Web Vitals.** No field data was read from Search Console or CrUX. Static export cannot use the Next.js image optimizer. Animations and GTM were left as they are.
- **Visible breadcrumb UI.** Machine-readable breadcrumbs were added. A visible crumb trail was not added, so the current page design stays intact.
- **Authors, tags, updated dates.** Not stored, because they are not known. The draft flag and the existing fields are the editing model.
- **HTTP status of unknown URLs on the live host.** The page is `noindex`. Whether Cloudflare returns a real 404 status still needs a check against production.

## Manual, needs a Google account

- In Tag Manager container `GTM-M5SX9Q7H`, add GA4 Event tags for `contact_click`, `whatsapp_click`, `booking_click`, `form_submit`, `form_success` and `tour_enquiry`, using measurement ID `G-WFSBKT9PML`. Publish the container.
- Do not add another `page_view` tag. The Google tag already sends the first page view and history page views.
- Turn off enhanced measurement form interactions if you do not want Google’s automatic `form_submit` beside the site’s own events. `tour_enquiry` is the confirmed Web3Forms success. `booking_click` is only the outbound book button.
- Search Console is not connected from this codebase. The verification meta tag is already in the layout. Submit `https://www.exploremountainbike.com/sitemap.xml` in the www property after deploy.
- Confirm the www property is the one that should be kept, matching the 301.

## Needs the business to verify before publishing

- The three files in `content/journal-drafts/`.
- Seasons, group size, deposit terms and “what is included” if they have changed since the FAQ and destination pages were written.
- Whether any live catalogue tour is an Explore-led Dolomites or Alps week. Right now the catalogue does not show that.
- A real Instagram URL before it is added to Organization schema. The value in code is only `https://instagram.com`.
- Named trails, huts, certificate titles and luxury inclusions. They are not on the site and were not invented.

## Left for later

- A checked Dolomites trail note, then internal links from `/destinations/dolomites`.
- Field Core Web Vitals after the new sitemap is submitted.
- A visible breadcrumb if you want it in the design.
- Translations and hreflang, only when real alternate URLs exist.
- Backlinks, using `SEO-BACKLINK-STRATEGY.md`. None have been built.

## Not claimed

- No ranking guarantee.
- No Search Console connection was completed from here.
- No Analytics property was created. The existing IDs were used.
- Custom events are in the data layer. They are not in GA4 reports until the tags above are published.
- No backlinks were acquired.
