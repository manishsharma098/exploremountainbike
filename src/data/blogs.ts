import { SITE_NAME, SITE_URL, absoluteUrl, crumbList, pageMeta, publishedIso } from '@/lib/seo';

/** One journal entry. Edit this file to add or change a post. */
export type BlogBlock = { h?: string; p: string };

export type Blog = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  cat: string;
  date: string;
  img: string;
  /** Destination slugs this post should link to. */
  places?: string[];
  body: BlogBlock[];
};

export const JOURNAL = {
  title: 'Mountain Bike Journal',
  description: 'Guides to Dolomites and Alpine mountain bike weeks, plus notes from the rides.',
};

export const journalMeta = pageMeta('/journal', JOURNAL.title, JOURNAL.description);

export const BLOGS: Blog[] = [
  {
    slug: 'dolomites-mountain-bike-week',
    title: 'A week of mountain biking in the Dolomites',
    seoTitle: 'A Dolomites Mountain Bike Week',
    description: 'What a Dolomites mountain bike week covers: the Sella passes, June to September, and how it differs from the live city-tour list.',
    excerpt: 'Four passes around the Sella, rifugio dinners, and a season that runs June to September. This is the week, not a list of trails we have not ridden in print.',
    cat: 'Places',
    date: 'December 12, 2026',
    img: 'd-dolomites',
    places: ['dolomites'],
    body: [
      { p: 'The Dolomites week is the pale towers, the Sella massif, and dinners at a rifugio after the passes. Mornings often take the road cols while they are still quiet. Later in the day the ride can drop onto trail when the light softens.' },
      { h: 'What the week actually is', p: 'Four passes around the Sella. Moderate mountain biking. A week that can stand on its own, or follow time in the Bernese Oberland. Maya Keller is the guide named for this place. She splits the year between the Oberland and the Dolomites and starts early so the Sella is still empty.' },
      { h: 'When to go', p: 'The season printed on the Dolomites page is June to September. That is the window we publish. It is not a promise about snow, lifts or a single best week. Ask for the dates you can travel and we reply with what is actually open.' },
      { h: 'Book the week, not a random Italy tour', p: 'The live tour list on this site is a separate catalogue, mostly city and e-bike rides. A Rome or Puglia listing is not this Dolomites week. If you want the Sella, start from the Dolomites page and send the enquiry from there. We do not publish a trail-by-trail guidebook, because those lines change with the month and we would rather describe the week we actually run.' },
    ],
  },
  {
    slug: 'best-time-to-mountain-bike-in-the-alps',
    title: 'When to mountain bike in the Alps',
    seoTitle: 'When to Mountain Bike in the Alps',
    description: 'Published seasons for Zermatt, the Dolomites, the Oberland, Lucerne and the other weeks. No invented weather stats.',
    excerpt: 'Lake roads open earlier. High valleys and Jungfrau downhill open later. These are the seasons printed on each destination page.',
    cat: 'Places',
    date: 'December 8, 2026',
    img: 'j8',
    places: ['lucerne', 'zurich', 'ticino', 'lauterbrunnen', 'interlaken', 'zermatt', 'grindelwald', 'st-moritz', 'dolomites', 'jungfrau'],
    body: [
      { p: 'The useful answer is the season on the destination you want, not a single “best month” for the whole Alps. High valleys are listed later than the lake roads.' },
      { h: 'April to October', p: 'Lucerne, Zurich and Ticino open the published window in April and run through October. These are the easier gates: lakeside roads, warm valleys, a first alpine week rather than a high hut traverse.' },
      { h: 'May, then June', p: 'Lauterbrunnen and Interlaken are published from May. Zermatt, Grindelwald, St. Moritz and the Dolomites are published from June through September. That is when those pages say the riding is on.' },
      { h: 'July to September', p: 'Jungfrau downhill is the shortest published window, July to September. It is lift-assisted height, not a long col day, so the season is the one on that page.' },
      { p: 'In the Bernese Oberland the weather can change in minutes, and the guide changes the day when it does. Pick the place whose season matches when you can travel, then ask. The live city tours on the trips page have their own durations. They do not inherit these alpine dates.' },
    ],
  },
  {
    slug: 'guided-or-self-guided-mountain-bike-tours',
    title: 'Guided or self-guided: which week this is',
    seoTitle: 'Guided or Self-Guided Bike Tours',
    description: 'How a guided Explore week is sized and what is included. These trips are guided. The live tour list is a different catalogue.',
    excerpt: 'Eight riders at most, a local guide, and the day changed when the weather moves. That is the week. It is not a self-guided route pack.',
    cat: 'Notes',
    date: 'December 2, 2026',
    img: 'j9',
    body: [
      { p: 'A guided week here means someone who rides that route all season is in the group. The group is eight riders at most, plus the guide. Many departures run with five or six. About half of guests travel alone, which is why the groups stay small.' },
      { h: 'What you are paying for', p: 'The published price includes stays, local transfers, guides, support where the route needs it, and most meals. Flights, travel insurance and drinks are on you. Bring your own bike if you love it, or ask for a hire bike in your size before you arrive. Helmets are not optional.' },
      { h: 'The guide calls the day', p: 'They are local, certified for that terrain, and the first to turn the group around. When the weather turns, the day changes. Every itinerary has another option, and sometimes that option is a lower valley with a better view.' },
      { h: 'This is not a self-guided product', p: 'A self-guided trip is the route and the beds without that person making the call. We do not describe that product. If that is what you want, say so when you write. Also do not treat every listing on the live trips page as one of these weeks. Those are operator tours you book on the operator’s page. The alpine weeks start from the destination pages.' },
    ],
  },
  {
    slug: 'the-rain-jacket-test-that-matters',
    title: 'The rain jacket test that matters',
    seoTitle: 'The Rain Jacket Test That Matters',
    description: 'Guides rate a rain jacket by one wet descent into Lauterbrunnen, not by a lab sheet.',
    excerpt: 'Skip the lab numbers. Our guides rate a jacket by one wet descent into Lauterbrunnen.',
    cat: 'Gear',
    date: 'October 5, 2026',
    img: 'j1',
    places: ['lauterbrunnen'],
    body: [
      { p: 'A jacket can look perfect in a product photo and still fail the only test that matters on these rides: one wet descent into Lauterbrunnen.' },
      { h: 'What the guides actually watch', p: 'They are not scoring waterproof ratings from a lab sheet. They notice whether you are still warm and able to see when the valley turns wet, and whether the jacket stays out of the way on the trail.' },
      { p: 'Lauterbrunnen is the place they use for that check. Forest trails leave the valley, the weather can turn, and the ride finishes back down among the waterfalls. If the jacket works there, it has earned a place in the kit.' },
    ],
  },
  {
    slug: 'train-for-a-hard-trek-in-eight-weeks',
    title: 'Train for a hard ride in eight weeks',
    seoTitle: 'Train for a Hard Ride in Eight Weeks',
    description: 'The plan sent before a Hard trip: hills, one long ride a week, and a rest day you do not skip.',
    excerpt: 'The simple plan we send before a Hard trip. Hills, a weekly long ride and one rest day you must not skip.',
    cat: 'Notes',
    date: 'October 19, 2026',
    img: 'j2',
    body: [
      { p: 'Before a Hard trip we send a simple plan. It is hills, a weekly long ride, and one rest day you must not skip.' },
      { h: 'Keep the week small', p: 'The point is to arrive able to ride the days that are marked Hard, not to collect extra workouts. Hills teach the climbing. The long ride teaches you to stay comfortable for more than an hour. The rest day is part of the plan, not a gap in it.' },
      { p: 'Each trip on the site is rated Easy, Moderate or Hard. If you already ride a few hours at the weekend, Moderate is the level we describe as comfortable. Hard trips need some climbing fitness, which is why the plan goes out before you travel.' },
    ],
  },
  {
    slug: 'five-swims-worth-the-cold',
    title: 'Five lakes worth the stop',
    seoTitle: 'Lakes Worth the Stop After a Climb',
    description: 'Swim stops from Brienz to the Engadin, after the ride, on Interlaken and Engadin weeks.',
    excerpt: 'From Brienz to the Engadin. The swim spots our groups actually use after a climb.',
    cat: 'Places',
    date: 'November 3, 2026',
    img: 'j3',
    places: ['interlaken', 'st-moritz'],
    body: [
      { p: 'The stops in this note run from Brienz to the Engadin: the swim spots the groups actually use after a climb.' },
      { h: 'After the ride, not instead of it', p: 'Interlaken sits between two lakes, and Engadin days leave the promenade for high lakes once the riding is done. The swim is the afternoon, after one big ride.' },
      { p: 'Finish the climb, then use the water the group already knows. That is the whole habit.' },
    ],
  },
  {
    slug: 'the-guide-who-reads-the-wind',
    title: 'The guide who reads the wind',
    seoTitle: 'The Guide Who Reads the Wind',
    description: 'Lukas has led the Matterhorn loop for fourteen years and still checks the ridge before the forecast.',
    excerpt: 'Lukas has led the Matterhorn loop for fourteen years. He still looks at the ridge before the forecast.',
    cat: 'Stories',
    date: 'September 21, 2026',
    img: 'j4',
    places: ['zermatt'],
    body: [
      { p: 'Lukas has led the Matterhorn loop for fourteen years. He still looks at the ridge before he looks at the forecast.' },
      { h: 'The ridge first', p: 'Zermatt riding is planned around weather and the snowline. A forecast is useful. The ridge in front of the village is the check he still makes, because the day has to match what the mountain is actually doing.' },
      { p: 'That is the same standard we describe for guides on these routes: locals who ride the route all season, and who will change the day when the mountain says so.' },
    ],
  },
  {
    slug: 'what-we-pack-for-ten-days-on-the-trail',
    title: 'What we pack for eight days on the bike',
    seoTitle: 'What to Pack for Eight Days on the Bike',
    description: 'A light kit, one luxury, and a trip-specific list that arrives after booking. Helmets are not optional.',
    excerpt: 'A light kit, one luxury and the three things we always leave at the hotel.',
    cat: 'Gear',
    date: 'September 8, 2026',
    img: 'j5',
    body: [
      { p: 'Eight days on the bike gets a light kit, one luxury, and three things that stay at the hotel.' },
      { h: 'The list comes after you book', p: 'We send a short, trip-specific packing list after booking. Helmets are not optional. The rest of the advice is to pack lighter than you think, and to leave at the hotel whatever you will not wear on the bike.' },
      { p: 'The luxury, and the three things that stay at the hotel, go on the list for the trip you are riding. They change with the route.' },
    ],
  },
  {
    slug: 'mountain-huts-worth-the-climb',
    title: 'Huts worth the last climb',
    seoTitle: 'Mountain Huts Worth the Last Climb',
    description: 'Rifugio nights in the Dolomites and hut beds on Zermatt and Engadin weeks. The hut has to earn the climb.',
    excerpt: 'Hot soup, a bike cellar and the best sunrise seats in the Alps and the Dolomites.',
    cat: 'Places',
    date: 'August 24, 2026',
    img: 'j6',
    places: ['dolomites', 'zermatt', 'st-moritz'],
    body: [
      { p: 'The huts we keep in the plan earn the last climb: hot soup, a bike cellar, and a seat for sunrise in the Alps or the Dolomites.' },
      { h: 'Where that shows up on a week', p: 'In the Dolomites the days can finish at a rifugio after the Sella passes. Around Zermatt and the Engadin, hut nights are part of the longer riding, including a loaded traverse that uses hut beds.' },
      { p: 'The standard is simple: the hut has to be worth the climb that gets you there, and the bike has to have somewhere to go for the night.' },
    ],
  },
  {
    slug: 'a-night-with-no-signal-above-zermatt',
    title: 'A night with no signal above Zermatt',
    seoTitle: 'A Night with No Signal above Zermatt',
    description: 'A hut night above Zermatt: tea on the stove, stars, and why that night stays in the plan.',
    excerpt: 'Tea on the hut stove, a sky full of stars and a quiet you forgot existed.',
    cat: 'Stories',
    date: 'August 10, 2026',
    img: 'j7',
    places: ['zermatt'],
    body: [
      { p: 'Above Zermatt the night in this note is tea on the hut stove, a sky full of stars, and a quiet that is hard to find in the village.' },
      { h: 'The hut is the point', p: 'Zermatt days start on quiet lanes and finish back in a car-free village. Some of the longer riding stays up, where the signal drops and the stove is the evening. That is the night this story is about.' },
      { p: 'It is the reason a hut night stays in the plan when the week can hold one.' },
    ],
  },
  {
    slug: 'walking-the-bernese-fog',
    title: 'Riding the Bernese fog',
    seoTitle: 'Riding the Bernese Fog',
    description: 'In the Oberland the weather changes in minutes. Interlaken, Grindelwald and Lauterbrunnen are close enough to change the day.',
    excerpt: 'In the Oberland the weather changes every ten minutes. That is the whole point of the route.',
    cat: 'Places',
    date: 'July 27, 2026',
    img: 'j8',
    places: ['interlaken', 'grindelwald', 'lauterbrunnen'],
    body: [
      { p: 'In the Bernese Oberland the weather changes every ten minutes. That is not a problem to edit out of the week. It is why the route has more than one option.' },
      { h: 'The day can move', p: 'Interlaken, Grindelwald and Lauterbrunnen sit close enough that a group can change valley, drop into forest, or wait out a face that has clouded in. Your guide changes the day. Every itinerary has a plan B, and sometimes plan B is a lower valley with a better view.' },
      { p: 'The fog is part of riding here. The job is to keep the day a ride you chose, not a ride the weather forced.' },
    ],
  },
  {
    slug: 'how-we-choose-a-guide',
    title: 'How we choose a guide',
    seoTitle: 'How We Choose a Mountain Bike Guide',
    description: 'Local, certified for the riding, and the first to turn the group around. Groups stay at eight.',
    excerpt: 'Local, certified for the riding, and the first to turn the group around when it matters.',
    cat: 'Notes',
    date: 'July 13, 2026',
    img: 'j9',
    body: [
      { p: 'A guide on these trips is local, certified for the riding, and the first person to turn the group around when it matters.' },
      { h: 'What that looks like', p: 'They ride the route all season, so they know which pass is shut and where the light is. Certification is for the terrain of that week, whether that is a road col, a trail descent or a downhill day. They are paid properly, and about half our guests travel alone into a group of eight at most.' },
      { p: 'The test is the decision on the day: the guide turns the group around before the mountain does it for them.' },
    ],
  },
];

export const blogBySlug = (slug: string) => BLOGS.find((b) => b.slug === slug);

export const blogsForPlace = (destSlug: string) => BLOGS.filter((b) => b.places?.includes(destSlug));

export const relatedBlogs = (slug: string, count = 3) => {
  const current = blogBySlug(slug);
  const rest = BLOGS.filter((b) => b.slug !== slug);
  if (!current?.places?.length) return rest.slice(0, count);
  return [...rest].sort((a, b) => {
    const score = (post: Blog) => post.places?.some((place) => current.places?.includes(place)) ? 1 : 0;
    return score(b) - score(a);
  }).slice(0, count);
};

export const blogMeta = (blog: Blog) => pageMeta(`/journal/${blog.slug}`, blog.seoTitle, blog.description);

export const blogSchemas = (blog: Blog) => {
  const iso = publishedIso(blog.date);
  return [
    crumbList([
      { name: 'Home', path: '/' },
      { name: 'Journal', path: '/journal' },
      { name: blog.title, path: `/journal/${blog.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: blog.seoTitle,
      description: blog.description,
      ...(iso ? { datePublished: iso } : {}),
      image: `${SITE_URL}/img/${blog.img}.webp`,
      mainEntityOfPage: absoluteUrl(`/journal/${blog.slug}`),
      articleSection: blog.cat,
      inLanguage: 'en',
      publisher: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/logo.png`,
      },
    },
  ];
};
