# Content plan — Explore Mountain Bike

Every journal post lives in `src/data/blogs.ts`. The journal index, article pages, homepage strip, destination notes and sitemap all read that file. There is no second blog and no CMS.

Three longer articles are published from facts already on the destination pages, the FAQ and the guide bios. They do not name trails, prices or a self-guided product the site does not sell.

## How to add a post later

1. Confirm the facts with someone who runs the trip.
2. Add an object to `BLOGS` in `src/data/blogs.ts` with `slug`, `title`, `seoTitle`, `description`, `excerpt`, `cat`, `date`, `img`, `body`, and optional `places`.
3. Put it where it should appear. The journal features the first post. The homepage shows the first three.
4. The sitemap is generated from `BLOGS`. No hand edit of `sitemap.xml`.
5. Point `places` at destination slugs that already exist so the note links to those pages and the destination page lists the note.

Fields available now: title, SEO title, description, slug, excerpt, body, featured image key, category, published date, destination links. There is no author, tags, or updated date because those facts are not in the content. Do not invent them.

Nine notes is small. Pagination is not needed until the index is long enough to be hard to scan.

## Editorial calendar

| # | Topic | Status | Where it should live | Blocker |
|---|---|---|---|---|
| 1 | A week of mountain biking in the Dolomites | Published | `/journal/dolomites-mountain-bike-week` | Named trails, distances and a live Dolomites booking URL are still not on the site. The article does not invent them. |
| 2 | Complete guide to mountain biking in the Dolomites | Do not write yet | Would duplicate `/destinations/dolomites` | Expand the destination page after a guide reviews it. Do not open a second Dolomites URL. |
| 3 | Best mountain bike holidays in Italy | Do not write yet | No honest URL | Live “Italy” tours are city and regional e-bike trips, not an Italy MTB holiday. |
| 4 | Guided or self-guided | Published | `/journal/guided-or-self-guided-mountain-bike-tours` | The article says these weeks are guided. It does not sell a self-guided product. |
| 5 | When to mountain bike in the Alps | Published | `/journal/best-time-to-mountain-bike-in-the-alps` | Seasons are the ones printed on the destination pages. |
| 6 | Essential gear for a mountain bike holiday | Brief only | Could extend `/journal/the-rain-jacket-test-that-matters` and the packing note | The site refuses a generic kit list and sends a trip-specific list after booking. A public list needs that real list. |
| 7 | How to prepare for your first multi-day cycling tour | Partly covered | `/journal/train-for-a-hard-trek-in-eight-weeks` | The published plan is hills, one long ride and a rest day. Do not invent week-by-week distances. |
| 8 | Mountain biking vs gravel riding | Partly covered | `/experiences` | The experiences page already splits the disciplines. A journal note can link there. It should not repeat the page. |
| 9 | What to expect on a guided mountain bike tour | Partly covered | `/about` and the FAQ on `/contact` | Use group size, what the price includes, and weather changes. Confirm the deposit line before repeating it in a new article. |
| 10 | How to choose the right mountain bike tour | Partly covered | `/experiences`, `/destinations/*`, `/trips` | Explain the two inventories: alpine weeks versus live operator tours. |
| 11 | Best alpine cycling routes for experienced riders | Do not write as a listicle yet | Zermatt (Hard), Jungfrau, Engadin, Dolomites | Route names beyond the published blurbs are missing. |
| 12 | Mountain bike holiday packing checklist | Brief only | `/journal/what-we-pack-for-ten-days-on-the-trail` | The public note does not name the items. Publish the real post-booking list or keep the note short. |
| 13 | How to plan a cycling holiday in Switzerland | Do not create a country doorway | Link the Swiss destination pages from a future note only after it has something the pages do not | A thin Switzerland page would compete with Zermatt, Lucerne and the others. |
| 14 | What makes a great local mountain bike guide | Published note | `/journal/how-we-choose-a-guide` | Certificate names are not published. Leave them out. |
| 15 | Beginner’s guide to mountain bike holidays | Brief only | Lucerne and Zurich pages are the easy weeks | Needs a confirmed “first week” recommendation from the business before a new article. |

## Already published notes

These nine are live. Each now has its own body, taken from the excerpt and from other copy already on the site. They are short on purpose.

- The rain jacket test that matters → Lauterbrunnen
- Train for a hard ride in eight weeks
- Five lakes worth the stop → Interlaken, St. Moritz
- The guide who reads the wind → Zermatt
- What we pack for eight days on the bike
- Huts worth the last climb → Dolomites, Zermatt, St. Moritz
- A night with no signal above Zermatt
- Riding the Bernese fog → Interlaken, Grindelwald, Lauterbrunnen
- How we choose a guide

The lakes note does not name five lakes. The title was already “Five lakes worth the stop” and the excerpt only gives the stretch from Brienz to the Engadin. Naming lakes that are not in the copy would be invented.

## What not to commission

- One hundred thin destination posts.
- A post whose only job is a keyword the live catalogue cannot fulfil.
- Guest posts that describe trips the site does not sell.
