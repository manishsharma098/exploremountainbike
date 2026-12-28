import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { Crumbs } from '@/components/Crumbs';
import { LiveTourCard, GuideCard, PageHero, Split, StoryCard } from '@/components/ui';
import { blogsForPlace, type Blog } from '@/data/blogs';
import { DESTS, GUIDES, byId, type Dest, type Guide } from '@/lib/data';
import { LIVE_TOURS } from '@/lib/liveTours';
import { crumbList, pageMeta } from '@/lib/seo';

const PLACE_TERMS: Record<string, string[]> = {
  'st-moritz': ['st. moritz', 'st moritz', 'engadin'],
  lucerne: ['lake lucerne'],
};

type Params = { params: { slug: string } };

const noteRank = (post: Blog, destSlug: string) =>
  (post.places?.[0] === destSlug ? 2 : 0) + ((post.places?.length || 0) === 1 ? 1 : 0);

export const generateStaticParams = () => DESTS.map((d) => ({ slug: d.slug }));
const destFaqs = (d: Dest, guide: Guide | undefined, hasLive: boolean): [string, string][] => {
  const place = d.slug === 'dolomites' ? 'the Dolomites' : d.name;
  return [
    [
      `When can you ride ${place}?`,
      `The season we publish for ${place} is ${d.season}. Ask with the dates you can travel and we reply with what is actually open.`,
    ],
    [
      `Are the weeks in ${place} guided?`,
      guide
        ? `Yes. Groups are eight riders at most, plus a local guide. ${guide.name} is the guide for ${place}. The live tour list is a separate catalogue of operator trips.`
        : 'Yes. Groups are eight riders at most, plus a local guide. The live tour list is a separate catalogue of operator trips.',
    ],
    hasLive
      ? [
          `How do I book a ride in ${place}?`,
          'Open a live tour on this page for the price and the booking page. For a private week, use Plan a ride and we reply within a day.',
        ]
      : [
          `How do I book a week in ${place}?`,
          `There is no live catalogue departure for ${place} yet. Use Plan a ride and we send three options for a private week.`,
        ],
  ];
};

export const generateMetadata = ({ params }: Params) => {
  const d = byId(DESTS, 'slug', params.slug);
  return d ? pageMeta(`/destinations/${d.slug}`, d.seoTitle, d.seoDescription) : {};
};

export default function Destination({ params }: Params) {
  const d = byId(DESTS, 'slug', params.slug);
  if (!d) notFound();
  const guides = GUIDES.filter((g) => g.dest === d.slug);
  const notes = [...blogsForPlace(d.slug)].sort((a, b) => noteRank(b, d.slug) - noteRank(a, d.slug)).slice(0, 6);
  const terms = [d.name.toLowerCase(), ...(PLACE_TERMS[d.slug] || [])];
  const live = LIVE_TOURS.filter((t) => {
    const hay = `${t.city} ${t.title}`.toLowerCase();
    return terms.some((term) => hay.includes(term));
  }).slice(0, 6);
  const faqs = destFaqs(d, guides[0], live.length > 0);
  if (d.slug === 'dolomites') {
    faqs.unshift(
      ['Is this a Dolomites bike tour or a city ride?', 'This page is the Dolomites bike tour: the Sella, June to September, a guide and a small group. It is also the cycling holiday in Italy we describe. The live trip list is a different catalogue. A Rome, Puglia or Barcelona listing is not this week.'],
      ['Is the riding mountain biking?', 'Yes. A Dolomites MTB tour here is moderate mountain biking, with road cols while they are quiet and trail later. It is not a downhill park.'],
      ['Is there a self-guided Dolomites bike tour?', 'Not from us. These weeks are guided. A self-guided route pack is a different product, and we will not rename this week to match that search.'],
      ['Can this be a Dolomites bike holiday?', 'Yes. A bike holiday, a bicycle tour and an Italy bike tour in the Dolomites are the same week on this page: the Sella, June to September, a guide, a small group.'],
    );
  }
  if (d.slug === 'zermatt' || d.slug === 'grindelwald' || d.slug === 'jungfrau' || d.slug === 'st-moritz') {
    faqs.push([
      `Can I hire a bike in ${d.name}?`,
      'Bring your own, or ask us to arrange a mountain, gravel or road bike in your size before you arrive. We are not a walk-in rental shop, and we do not publish another shop’s prices. If you want an e-bike, ask and we will say whether that week can take one.',
    ]);
  }
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };

  return (
    <>
      <JsonLd data={crumbList([{ name: 'Home', path: '/' }, { name: d.name, path: `/destinations/${d.slug}` }])} />
      <JsonLd data={faqLd} />
      <PageHero k={d.img}>
        <div className="phero-copy">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: d.name, path: `/destinations/${d.slug}` }]} />
          <span className="pill pill-sm pill-white rv">{d.country}</span>
          <h1 className="h-xl place-title"><Split text={d.h1} /></h1>
          <p className="rv" style={{ maxWidth: 420, fontSize: 16, color: 'rgba(255,255,255,.86)' }}>{d.blurb}</p>
        </div>
        <div className="pills rv" style={{ gap: 10, alignItems: 'center' }}>
          <span className="pill pill-glass">Best time · {d.season}</span>
          <Link className="btn btn-lime btn-sm" href={`/contact?dest=${d.slug}`}>Plan a ride here</Link>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap split" style={{ gridTemplateColumns: '1fr 1.15fr', alignItems: 'start' }}>
          <div>
            <h2 className="h-l"><Split text="Why ride | here." /></h2>
            <p className="lead rv" style={{ fontSize: 16, marginTop: 18 }}>{d.about}</p>
            <Link className="btn btn-ink rv" href={`/contact?dest=${d.slug}`} style={{ marginTop: 28 }}>Plan a ride here</Link>
          </div>
          <div className="days-card rv">
            {d.facts.map(([label, text]) => (
              <div key={label}>
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {d.slug === 'dolomites' && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h-l"><Split text="The bike | tour." /></h2>
            <div className="dest-long">
              <p>A Dolomites bike tour on this page is a guided week in northern Italy, around the Sella. Call it a bike holiday, a bike trip, a bicycle tour or a cycling tour: it is the same week, and it is the Italy bike tour we mean when the Dolomites are the point. Four passes, rifugio dinners, and moderate mountain biking. Mornings often take the road cols while they are still quiet. Later the ride can move onto trail. Maya Keller is the guide named for this place. She starts early so the Sella is still empty. The season we publish is June to September.</p>
              <h3>Mountain biking in the Italian Dolomites</h3>
              <p>The rock is pale limestone. The circuit riders look up before they book is the Sella Ronda: Passo Sella, Passo Gardena, Passo Pordoi and Passo Campolongo. Treat that as the geography of the massif, not as a promise that a given morning follows the signs in a fixed order. The guide sets the day, and changes it when the weather changes. We do not publish a trail-by-trail file, because those lines move with the month.</p>
              <p>There is no live catalogue departure for the Dolomites yet. Ask for a private week and we send three options. The trips list is a separate catalogue of operator rides, many of them city and e-bike tours. Do not book one of those and expect the towers.</p>
              <h3>Read before you write</h3>
              <ul>
                <li><Link href="/blog/dolomites-cycling-tour-guide">Dolomites cycling tours: the complete adventure guide</Link></li>
                <li><Link href="/blog/mountain-biking-in-the-italian-dolomites">Mountain biking in the Italian Dolomites</Link></li>
                <li><Link href="/blog/best-time-to-cycle-the-dolomites">The best time to cycle the Dolomites</Link></li>
                <li><Link href="/blog/before-you-mountain-bike-the-dolomites">What to know before you go</Link></li>
                <li><Link href="/blog/why-the-dolomites-are-a-cycling-destination">Why these mountains hold cyclists</Link></li>
                <li><Link href="/blog/dolomites-or-the-swiss-alps">Dolomites or the Swiss Alps</Link></li>
                <li><Link href="/blog/how-to-plan-a-mountain-bike-holiday-in-italy">How to plan a mountain bike holiday in Italy</Link></li>
                <li><Link href="/blog/guided-or-self-guided-mountain-bike-tours">Guided or self-guided</Link></li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {d.slug === 'zermatt' && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h-l"><Split text="The bike | tour." /></h2>
            <div className="dest-long">
              <p>A Zermatt bike tour here is an alpine bike week: hard mountain biking in a car-free village, with the Matterhorn in view. Days start on quiet lanes, climb onto high singletrack, and can finish at a hut. Lukas Meier is the guide named for this place. The season we publish is June to September. We plan around weather and the snowline.</p>
              <p>We do not publish a named-trail list, so this is not a Zermatt bike-trails directory. The lines change with snow and the day, and the guide changes the ride when the ridge says so. Bike hire can be arranged before you arrive. We are not a walk-in hire shop in the village. This is a poor first alpine week. If the Dolomites are the other place you are weighing, read <Link href="/blog/dolomites-or-the-swiss-alps">Dolomites or the Swiss Alps</Link>.</p>
            </div>
          </div>
        </section>
      )}

      {d.slug === 'st-moritz' && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h-l"><Split text="Cycling from | St. Moritz." /></h2>
            <div className="dest-long">
              <p>Cycling in St. Moritz on this page is the Engadin bikepacking week. You start in St. Moritz, then the riding is high lakes, the Bernina and hut nights with a loaded bike. Ingrid Caduff is the guide named for this place. The season we publish is June to September. It is hard riding, not an easy lake loop and not a city e-bike tour.</p>
              <p>There is no live catalogue departure yet. Ask for a private week. Bike hire can be arranged before you arrive. We are not a walk-in rental shop. For how this week sits next to Zermatt or the Dolomites, read <Link href="/blog/dolomites-or-the-swiss-alps">Dolomites or the Swiss Alps</Link>.</p>
            </div>
          </div>
        </section>
      )}

      {d.slug === 'grindelwald' && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h-l"><Split text="The bike | tour." /></h2>
            <div className="dest-long">
              <p>A Grindelwald bike tour here is gravel under the Eiger, not a downhill park and not a road race. Farm tracks, meadow paths, and descents that finish at a bakery. Toni Gerber picks the track by the cloud on the face and how the gravel is draining. The season we publish is June to September. The pace is moderate, with a long lunch.</p>
              <p>There is no live catalogue departure yet. Ask for a private week. For how this week sits next to Zermatt or the Dolomites, read <Link href="/blog/dolomites-or-the-swiss-alps">Dolomites or the Swiss Alps</Link>.</p>
            </div>
          </div>
        </section>
      )}

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-l"><Split text="Rides here." /></h2>
              <p className="lead rv" style={{ fontSize: 16 }}>
                {live.length > 0
                  ? 'Live tours you can book. Open a ride for the price and booking page.'
                  : `No live catalogue departure for ${d.slug === 'dolomites' ? 'the Dolomites' : d.name} yet. Ask for a private week and we send three options.`}
              </p>
            </div>
            <Link className="btn btn-line rv" href="/trips">See all trips</Link>
          </div>
          {live.length > 0 ? (
            <div className="trip-grid g3">{live.map((t) => <LiveTourCard key={t.slug} t={t} />)}</div>
          ) : (
            <div className="dest-rail">
              <Link className="dest-tour dest-tour-ask" href={`/contact?dest=${d.slug}`}>
                <span className="h-s">Private week in {d.name}</span>
                <span>Tell us when you want to ride and we will send three options.</span>
                <span className="btn btn-ink btn-sm">Plan a private week</span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {notes.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head">
              <h2 className="h-l"><Split text="Notes from here." /></h2>
              <Link className="btn btn-line rv" href="/blog">Journal</Link>
            </div>
            <div className="story-grid">{notes.map((p) => <StoryCard key={p.slug} p={p} excerpt />)}</div>
          </div>
        </section>
      )}

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="h-l"><Split text="Before you | write." /></h2>
          <div className="dest-faq">
            {faqs.map(([q, a]) => (
              <div key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="sec-head"><div>
              <h2 className="h-l"><Split text="Your guides here." /></h2>
              <p className="lead rv" style={{ fontSize: 16 }}>The people who meet you with the bikes ready and know where lunch is.</p>
            </div></div>
            <div className="guide-grid">{guides.map((g) => <GuideCard key={g.id} g={g} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
