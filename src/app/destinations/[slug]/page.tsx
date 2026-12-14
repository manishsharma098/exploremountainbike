import Link from 'next/link';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { LiveTourCard, GuideCard, PageHero, Split, StoryCard } from '@/components/ui';
import { blogsForPlace } from '@/data/blogs';
import { DESTS, GUIDES, byId } from '@/lib/data';
import { LIVE_TOURS } from '@/lib/liveTours';
import { crumbList, pageMeta } from '@/lib/seo';

const PLACE_TERMS: Record<string, string[]> = {
  'st-moritz': ['st. moritz', 'st moritz', 'engadin'],
  lucerne: ['lake lucerne'],
};

type Params = { params: { slug: string } };

export const generateStaticParams = () => DESTS.map((d) => ({ slug: d.slug }));
export const generateMetadata = ({ params }: Params) => {
  const d = byId(DESTS, 'slug', params.slug);
  return d ? pageMeta(`/destinations/${d.slug}`, `${d.name} Mountain Bike Tours`, d.blurb) : {};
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

  return (
    <>
      <JsonLd data={crumbList([{ name: 'Home', path: '/' }, { name: d.name, path: `/destinations/${d.slug}` }])} />
      <PageHero k={d.img}>
        <div>
          <span className="pill pill-sm pill-white rv">{d.country}</span>
          <h1 className="h-xl" style={{ margin: '18px 0 22px' }}><Split text={d.name} /></h1>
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
                Live tours you can book. Open a ride for the price and booking page.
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
