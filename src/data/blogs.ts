import type { Metadata } from 'next';
import { GUIDE_POSTS } from '@/data/posts';
import type { Blog, ClusterId } from '@/data/blogTypes';
import { SITE_NAME, SITE_URL, absoluteUrl, crumbList, pageMeta, publishedIso } from '@/lib/seo';
import { imgAlt } from '@/lib/data';

export type { Blog, ClusterId } from '@/data/blogTypes';

export const JOURNAL = {
  title: 'Mountain Bike Journal',
  description: 'Guides to Dolomites cycling tours, mountain bike adventures and how to choose a week.',
};

export const CLUSTERS: { id: ClusterId; title: string; text: string; href: string; cta: string }[] = [
  {
    id: 'dolomites',
    title: 'Dolomites cycling',
    text: 'How a Dolomites cycling tour is put together, what the mountain biking is like, and when to go. The week itself is booked from the destination page.',
    href: '/destinations/dolomites',
    cta: 'Dolomites cycling tours',
  },
  {
    id: 'adventures',
    title: 'Mountain bike adventures',
    text: 'The alpine weeks we actually describe, how they differ from the live catalogue, and how to choose one.',
    href: '/blog/best-mountain-bike-adventures-in-europe',
    cta: 'See the adventures',
  },
  {
    id: 'retreats',
    title: 'Mountain bike retreats',
    text: 'What a retreat-shaped week looks like here: a small group, one good ride, and a base that is a hut or an inn rather than a spa we do not sell.',
    href: '/blog/how-to-choose-a-mountain-bike-retreat',
    cta: 'Choose a retreat week',
  },
];

export const journalMeta = pageMeta('/blog', JOURNAL.title, JOURNAL.description);

const NOTES: Blog[] = [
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
    cluster: 'dolomites',
    body: [
      { p: 'The Dolomites week is the pale towers, the Sella massif, and dinners at a rifugio after the passes. Mornings often take the road cols while they are still quiet. Later in the day the ride can drop onto trail when the light softens.' },
      { h: 'What the week actually is', p: 'Four passes around the Sella. Moderate mountain biking. A week that can stand on its own, or follow time in the Bernese Oberland. Maya Keller is the guide named for this place. She splits the year between the Oberland and the Dolomites and starts early so the Sella is still empty.' },
      { h: 'When to go', p: 'The season printed on the Dolomites page is June to September. That is the window we publish. It is not a promise about snow, lifts or a single best week. Ask for the dates you can travel and we reply with what is actually open.' },
      { h: 'Book the week, not a random Italy tour', p: 'The live tour list on this site is a separate catalogue, mostly city and e-bike rides. A Rome or Puglia listing is not this Dolomites week. If you want the Sella, start from the [Dolomites cycling tours](/destinations/dolomites) page and send the enquiry from there. We do not publish a trail-by-trail guidebook, because those lines change with the month and we would rather describe the week we actually run.' },
      { p: 'The longer briefing is the [Dolomites cycling tour guide](/blog/dolomites-cycling-tour-guide). Season detail is in [the best time to cycle the Dolomites](/blog/best-time-to-cycle-the-dolomites).' },
    ],
  },
  {
    slug: 'best-time-to-mountain-bike-in-the-alps',
    title: 'When to mountain bike in the Alps',
    seoTitle: 'Best Time to Mountain Bike the Alps',
    description: 'The best time to mountain bike in the Alps is the season on the page you want. Zermatt and Grindelwald from June. Lakes from April. No invented weather stats.',
    updated: 'December 17, 2026',
    excerpt: 'Lake roads open earlier. High valleys and Jungfrau downhill open later. These are the seasons printed on each destination page.',
    cat: 'Places',
    date: 'December 8, 2026',
    img: 'j8',
    places: ['lucerne', 'zurich', 'ticino', 'lauterbrunnen', 'interlaken', 'zermatt', 'grindelwald', 'st-moritz', 'dolomites', 'jungfrau'],
    cluster: 'adventures',
    body: [
      { p: 'The useful answer is the season on the destination you want, not a single “best month” for the whole Alps. High valleys are listed later than the lake roads.' },
      { h: 'April to October', p: 'Lucerne, Zurich and Ticino open the published window in April and run through October. These are the easier gates: lakeside roads, warm valleys, a first alpine week rather than a high hut traverse.' },
      { h: 'May, then June', p: 'Lauterbrunnen and Interlaken are published from May. Zermatt, Grindelwald, St. Moritz and the Dolomites are published from June through September. That is when those pages say the riding is on.' },
      { h: 'July to September', p: 'Jungfrau downhill is the shortest published window, July to September. It is lift-assisted height, not a long col day, so the season is the one on that page.' },
      { h: 'How to use the list', p: 'Match the dates you can travel to the place, then write. A May trip can be [Lauterbrunnen](/destinations/lauterbrunnen), [Interlaken](/destinations/interlaken), [Lucerne](/destinations/lucerne) or [Zurich](/destinations/zurich). It cannot be sold as [Zermatt](/destinations/zermatt), [Grindelwald](/destinations/grindelwald) or the [Dolomites](/destinations/dolomites), because those pages open in June. [Jungfrau downhill](/destinations/jungfrau) waits until July. We do not rank a single best week of the summer, and we do not borrow one valley’s season for another.' },
      { p: 'In the Bernese Oberland the weather can change in minutes, and the guide changes the day when it does. Pick the place whose season matches when you can travel, then ask. The live city tours on the trips page have their own durations. They do not inherit these alpine dates. For the Dolomites window on its own, read [the best time to cycle the Dolomites](/blog/best-time-to-cycle-the-dolomites). If you are choosing the range, not the month, read [Dolomites or the Swiss Alps](/blog/dolomites-or-the-swiss-alps).' },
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
    cluster: 'adventures',
    body: [
      { p: 'A jacket can look perfect in a product photo and still fail the only test that matters on these rides: one wet descent into Lauterbrunnen.' },
      { h: 'What the guides actually watch', p: 'They are not scoring waterproof ratings from a lab sheet. They notice whether you are still warm and able to see when the valley turns wet, and whether the jacket stays out of the way on the trail.' },
      { p: 'Lauterbrunnen is the place they use for that check. Forest trails leave the valley, the weather can turn, and the ride finishes back down among the waterfalls. If the jacket works there, it has earned a place in the kit. The wider kit is in [what to pack for a mountain bike adventure](/blog/what-we-pack-for-ten-days-on-the-trail).' },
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
    cluster: 'adventures',
    body: [
      { p: 'Before a Hard trip we send a simple plan. It is hills, a weekly long ride, and one rest day you must not skip.' },
      { h: 'Keep the week small', p: 'The point is to arrive able to ride the days that are marked Hard, not to collect extra workouts. Hills teach the climbing. The long ride teaches you to stay comfortable for more than an hour. The rest day is part of the plan, not a gap in it.' },
      { p: 'Each trip on the site is rated Easy, Moderate or Hard. If you already ride a few hours at the weekend, Moderate is the level we describe as comfortable. Hard trips need some climbing fitness, which is why the plan goes out before you travel. A first week should start easier: see the [beginner’s guide](/blog/beginners-guide-to-mountain-biking-holidays).' },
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
    cluster: 'adventures',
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
    cluster: 'adventures',
    body: [
      { p: 'Lukas has led the Matterhorn loop for fourteen years. He still looks at the ridge before he looks at the forecast.' },
      { h: 'The ridge first', p: 'Zermatt riding is planned around weather and the snowline. A forecast is useful. The ridge in front of the village is the check he still makes, because the day has to match what the mountain is actually doing.' },
      { p: 'That is the same standard we describe for guides on these routes: locals who ride the route all season, and who will change the day when the mountain says so. The [Zermatt mountain bike tours](/destinations/zermatt) page is where that week starts.' },
    ],
  },
  {
    slug: 'mountain-huts-worth-the-climb',
    title: 'Huts worth the last climb',
    seoTitle: 'Mountain Huts Worth the Last Climb',
    description: 'Hut-to-hut biking here means rifugio nights in the Dolomites and hut beds on Zermatt and Engadin weeks. No invented hut list.',
    excerpt: 'Hot soup, a bike cellar and the best sunrise seats in the Alps and the Dolomites.',
    cat: 'Places',
    date: 'August 24, 2026',
    img: 'j6',
    places: ['dolomites', 'zermatt', 'st-moritz'],
    cluster: 'dolomites',
    body: [
      { p: 'The huts we keep in the plan earn the last climb: hot soup, a bike cellar, and a seat for sunrise in the Alps or the Dolomites.' },
      { h: 'Where that shows up on a week', p: 'In the Dolomites the days can finish at a rifugio after the Sella passes. Around Zermatt and the Engadin, hut nights are part of the longer riding, including a loaded traverse that uses hut beds.' },
      { h: 'Hut to hut, as we actually run it', p: 'A search for hut-to-hut mountain biking usually wants a chain of named refuges. We do not publish that chain. On the [Dolomites bike tours](/destinations/dolomites) page, a day can finish at a rifugio after the Sella passes. On the [Engadin bikepacking](/destinations/st-moritz) week the bike is loaded and the nights are huts, including one night outside. Around [Zermatt](/destinations/zermatt) some longer riding stays up. The hut still has to earn the climb, and the bike still needs a cellar. If you need the names before you book, ask. A closed hut is worse than a name we refused to invent.' },
      { p: 'The standard is simple: the hut has to be worth the climb that gets you there, and the bike has to have somewhere to go for the night. For the Dolomites week, start from [Dolomites bike tours](/destinations/dolomites).' },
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
    cluster: 'adventures',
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
    cluster: 'adventures',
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
    cluster: 'adventures',
    body: [
      { p: 'A guide on these trips is local, certified for the riding, and the first person to turn the group around when it matters.' },
      { h: 'What that looks like', p: 'They ride the route all season, so they know which pass is shut and where the light is. Certification is for the terrain of that week, whether that is a road col, a trail descent or a downhill day. They are paid properly, and about half our guests travel alone into a group of eight at most.' },
      { p: 'The test is the decision on the day: the guide turns the group around before the mountain does it for them. The longer comparison is [guided or self-guided mountain bike tours](/blog/guided-or-self-guided-mountain-bike-tours).' },
    ],
  },
];

export const BLOGS: Blog[] = [...GUIDE_POSTS, ...NOTES];

const seen = new Set<string>();
for (const post of BLOGS) {
  if (seen.has(post.slug)) throw new Error(`Duplicate blog slug: ${post.slug}`);
  seen.add(post.slug);
  if (seen.has(`t:${post.seoTitle}`)) throw new Error(`Duplicate SEO title: ${post.seoTitle}`);
  seen.add(`t:${post.seoTitle}`);
  if (seen.has(`d:${post.description}`)) throw new Error(`Duplicate meta description: ${post.description}`);
  seen.add(`d:${post.description}`);
}

export const blogBySlug = (slug: string) => BLOGS.find((b) => b.slug === slug);

export const blogsForPlace = (destSlug: string) => BLOGS.filter((b) => b.places?.includes(destSlug));

export const relatedBlogs = (slug: string, count = 3) => {
  const current = blogBySlug(slug);
  const rest = BLOGS.filter((b) => b.slug !== slug);
  return [...rest].sort((a, b) => {
    const score = (post: Blog) => {
      let n = 0;
      if (current?.cluster && post.cluster === current.cluster) n += 2;
      if (current?.places?.some((place) => post.places?.includes(place))) n += 1;
      return n;
    };
    return score(b) - score(a);
  }).slice(0, count);
};

export const blogPath = (slug: string) => `/blog/${slug}`;

export const blogMeta = (blog: Blog): Metadata => {
  const path = blogPath(blog.slug);
  const base = pageMeta(path, blog.seoTitle, blog.description, {
    url: `/img/${blog.img}.webp`,
    alt: blog.imageAlt || imgAlt(blog.img),
  });
  const published = publishedIso(blog.date);
  const modified = publishedIso(blog.updated || blog.date);
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      ...(published ? { publishedTime: published } : {}),
      ...(modified ? { modifiedTime: modified } : {}),
    },
  };
};

const publisher = {
  '@type': 'Organization' as const,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject' as const,
    url: `${SITE_URL}/logo.png`,
  },
};

export const blogSchemas = (blog: Blog) => {
  const iso = publishedIso(blog.date);
  const modified = publishedIso(blog.updated || blog.date);
  const path = blogPath(blog.slug);
  const schemas: object[] = [
    crumbList([
      { name: 'Home', path: '/' },
      { name: 'Journal', path: '/blog' },
      { name: blog.title, path },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: blog.title,
      description: blog.description,
      ...(iso ? { datePublished: iso } : {}),
      ...(modified ? { dateModified: modified } : {}),
      image: `${SITE_URL}/img/${blog.img}.webp`,
      mainEntityOfPage: absoluteUrl(path),
      articleSection: blog.cat,
      inLanguage: 'en',
      author: publisher,
      publisher,
    },
  ];
  if (blog.faqs?.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: blog.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
      })),
    });
  }
  return schemas;
};

export const blogIndexSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: JOURNAL.title,
  description: JOURNAL.description,
  url: absoluteUrl('/blog'),
  inLanguage: 'en',
  publisher,
  blogPost: BLOGS.map((blog) => ({
    '@type': 'BlogPosting',
    headline: blog.title,
    url: absoluteUrl(blogPath(blog.slug)),
    ...(publishedIso(blog.date) ? { datePublished: publishedIso(blog.date) } : {}),
  })),
});
