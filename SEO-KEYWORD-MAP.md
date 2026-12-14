# Keyword map — Explore Mountain Bike

No search volumes, difficulty scores or ranking positions are included. Those were not measured. The Google Search Console phrases below are the ones supplied for this project. “Existing ranking page” means the URL that should own the intent, not a confirmed Google ranking.

Live catalogue check (14 December 2026): 186 tours in `src/data/live-tours.json`. City and title search found no Dolomites, Zermatt, Interlaken, Grindelwald or Switzerland tours. One Lucerne e-bike title exists. Italian matches are city and regional e-bike tours (Rome, Puglia and others), not Dolomites mountain bike trips.

## Primary pages (do not give two URLs the same head term)

| Page | Intent | Head term to protect | Do not also target with |
|---|---|---|---|
| `/` | Commercial, brand | Mountain bike tours and cycling holidays | A second homepage-style tours URL |
| `/destinations/dolomites` | Commercial, destination | Dolomites bike tours / Dolomites cycling | A new Dolomites doorway, or a Rome e-bike URL |
| `/destinations/zermatt` | Commercial, destination | Zermatt mountain bike tours | |
| `/destinations/lauterbrunnen` | Commercial, destination | Lauterbrunnen mountain bike trails | |
| `/destinations/interlaken` | Commercial, destination | Interlaken cycling holiday | |
| `/destinations/grindelwald` | Commercial, destination | Grindelwald gravel | |
| `/destinations/st-moritz` | Commercial, destination | Engadin / St. Moritz bikepacking | |
| `/destinations/jungfrau` | Commercial, destination | Jungfrau downhill | |
| `/destinations/lucerne` | Commercial, destination | Lucerne cycling | The one live Lucerne e-bike can be linked; it is not the lakeside week |
| `/destinations/zurich` | Commercial, destination | Zurich cycling holiday | |
| `/destinations/ticino` | Commercial, destination | Ticino gravel | |
| `/trips` | Transactional | Live cycling tours you can book | The homepage head term |
| `/trips/[slug]` | Transactional | That tour’s own name | A destination head term |
| `/experiences` | Commercial investigation | Mountain biking, gravel and road | |
| `/about` | Trust | Small-group guided mountain bike tours | |
| `/contact` | Enquiry | Plan a mountain bike tour | |
| `/journal` | Informational hub | Mountain bike journal | |
| `/journal/[slug]` | Informational | That note’s title | The destination head term. Link to the destination instead |

## Search Console phrases

| Target phrase | Intent | Destination | Recommended page | Existing page | Content note |
|---|---|---|---|---|---|
| dolomites bike tours | Commercial | Dolomites | `/destinations/dolomites` | Yes | Owns this phrase. Live catalogue has no Dolomites tour to attach. |
| dolomites bike tour | Commercial | Dolomites | `/destinations/dolomites` | Yes | Same URL as the plural. Do not split. |
| dolomites cycling tour | Commercial | Dolomites | `/destinations/dolomites` | Yes | Same URL. |
| dolomites bicycle tours | Commercial | Dolomites | `/destinations/dolomites` | Yes | Same URL. |
| dolomite cycling tours | Commercial | Dolomites | `/destinations/dolomites` | Yes | Same URL. |
| bike tour dolomites | Commercial | Dolomites | `/destinations/dolomites` | Yes | Same URL. |
| bike holiday dolomites | Commercial | Dolomites | `/destinations/dolomites` | Yes | Same URL. Holiday language is already in the destination blurb. |
| italy bike tours dolomites | Commercial | Dolomites, Italy | `/destinations/dolomites` | Yes | Do not send this to generic Italy e-bike tours. |
| luxury mountain bike tours | Commercial | Not a defined product | `/contact` and `/about` | No luxury URL | Do not create a luxury page until the business defines what luxury includes. |
| mountain bike trips near me | Local | Searcher’s location | None | No | A single URL cannot answer “near me”. Skip. |

## Other terms the existing pages can hold

| Term | Intent | Page | Note |
|---|---|---|---|
| zermatt mountain bike | Commercial | `/destinations/zermatt` | Description and season are already on the page. |
| lauterbrunnen singletrack | Commercial | `/destinations/lauterbrunnen` | |
| interlaken road cycling | Commercial | `/destinations/interlaken` | |
| grindelwald gravel | Commercial | `/destinations/grindelwald` | |
| engadin bikepacking | Commercial | `/destinations/st-moritz` | |
| jungfrau downhill | Commercial | `/destinations/jungfrau` | Published season is July to September. |
| guided mountain bike tour | Commercial | `/about`, `/journal/how-we-choose-a-guide` | Groups of eight, local guides. |
| cycling holiday switzerland | Commercial | Destination pages for the Swiss places | There is no Switzerland index. Do not add an empty country page. |
| book a bike tour / e-bike tour | Transactional | `/trips` and the matching `/trips/[slug]` | Use the live title, city and price. |
| mountain bike journal / packing / guides | Informational | `/journal` and the matching note | Notes must stay narrower than the destination page. |

## Rules

- One primary phrase family per URL. All Dolomites variants point at `/destinations/dolomites`.
- Journal articles support a destination. They do not get their own Dolomites head term.
- Do not point Dolomites queries at Italian city e-bike tours.
- Do not publish a new URL for a place that is not in `DESTS` or `live-tours.json`.
