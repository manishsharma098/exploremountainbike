# Explore Mountain Bike — what should happen next

This is the plan for https://www.exploremountainbike.com/. It is not a promise of rankings, clicks, or first-page results. Google decides those.

Search Console data used here is the longer report, 1–21 December 2026. The 24-hour report (0 clicks, 14 impressions) is too small to steer the site.

## What the search data actually says

The site is being shown, mostly on page 7 to 9. A few queries sit closer:

| Query | Impressions | Position | What it means |
|---|---:|---:|---|
| bike tour dolomites | 32 | 84.8 | Most impressions. Still far from page 1. |
| dolomites bike tours | 19 | 89.8 | Same intent as the row above. |
| bike holiday dolomites | 15 | 79.8 | Same Dolomites week. |
| dolomites cycling tour | 12 | 37.0 | Best Dolomites position with real impressions. |
| cycling st moritz | 8 | 27.3 | Closest destination query to page 1. |
| grindelwald bike | 3 | 31.7 | Small, but closer than the Dolomites bike-tour queries. |
| zermatt bike / bike zermatt | 11 each | about 63–67 | Real, but not close yet. |
| biking in mountains | 9 | 44.2 | Broad. Homepage can support it. It should not get its own page. |

One impression at position 2, 5, or 8 is not a ranking. Queries such as a Sao Paulo bike shop, a Bangkok beer bike, Amsterdam rental, or “near me” are not this site’s tours. Do not build pages for them.

## What is already live

- Unique titles, descriptions, canonicals, sitemap, and robots.txt.
- Blog at `/blog`, with guides for the Dolomites, seasons, guided trips, and choosing a week.
- Dolomites, Zermatt, and Grindelwald pages matched to the bike-tour searches.
- Old `/journal` URLs redirect to `/blog`.
- Contact links with `?dest=` correctly point their canonical at `/contact`. Those Search Console rows are not errors.

## What should happen, in order

1. **Put the waiting title changes live.** They are written, and they are not on the live site yet.
   - Dolomites title should become “Dolomites Bike & Cycling Tours”, because both “bike tour” and “cycling tour” are real searches.
   - St. Moritz title and heading should become “Cycling in St. Moritz”, because the search is “cycling st moritz” and that query is already around position 27.
2. **Push and deploy.** A change that stays on the laptop cannot change Google.
3. **Fix the bare domain.** `https://exploremountainbike.com` currently returns the site instead of redirecting to `https://www.exploremountainbike.com`. The worker code already redirects. The apex hostname is not reaching that worker. This is a Cloudflare setting, not a new page.
4. **In Search Console, after deploy:** submit `https://www.exploremountainbike.com/sitemap.xml` again, then request indexing for `/destinations/dolomites` and `/destinations/st-moritz`.
5. **Wait and read the next 28-day report.** Do not change titles again after a few days. Rankings move slowly.
6. **Add the missing Dolomites facts when they are real:** dates, price, and what a week includes. The page is still an enquiry. Sites above it usually show a bookable week. Do not invent those details.

## What should not happen

- No promise that the site will be first for every bike or cycling search.
- No new page for every Search Console query.
- No luxury page, until the business defines what luxury includes.
- No “near me” page. One website cannot answer that for every searcher.
- No fake reviews, fake prices, or a made-up Dolomites trail list.
- No more title changes every few days. That makes it impossible to see what worked.

## How to judge progress

Look at the 28-day Search Console report, not one day.

Useful signs, in order:

1. Google has recrawled `/destinations/dolomites` and `/destinations/st-moritz`.
2. Impressions for “dolomites cycling tour”, “bike tour dolomites”, and “cycling st moritz” stay or rise.
3. Average position for those queries moves up over several weeks.
4. Clicks come after the position is close enough for people to see the result. A page-8 result rarely gets clicks, even with a good title.

If position stays on page 7 to 9 after the pages are recrawled, the next limit is the offer itself and the site’s authority, not another round of keyword edits.
