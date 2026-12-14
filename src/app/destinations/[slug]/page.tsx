import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { LiveTourCard, GuideCard, PageHero, Split, StoryCard } from '@/components/ui';
import { blogsForPlace } from '@/data/blogs';
import { DESTS, GUIDES, byId, type Dest, type Guide } from '@/lib/data';
import { LIVE_TOURS } from '@/lib/liveTours';
import { crumbList, pageMeta } from '@/lib/seo';

const PLACE_TERMS: Record<string, string[]> = {
  'st-moritz': ['st. moritz', 'st moritz', 'engadin'],
  lucerne: ['lake lucerne'],
};

type Params = { params: { slug: string } };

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
  const notes = blogsForPlace(d.slug);
  const terms = [d.name.toLowerCase(), ...(PLACE_TERMS[d.slug] || [])];
  const live = LIVE_TOURS.filter((t) => {
    const hay = `${t.city} ${t.title}`.toLowerCase();
    return terms.some((term) => hay.includes(term));
  }).slice(0, 6);
  const faqs = destFaqs(d, guides[0], live.length > 0);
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
              <Link className="btn btn-line rv" href="/journal">Journal</Link>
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
