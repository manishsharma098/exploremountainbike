import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DestTourCard, GuideCard, PageHero, Split } from '@/components/ui';
import { DESTS, TRIPS, GUIDES, byId } from '@/lib/data';

type Params = { params: { slug: string } };

export const generateStaticParams = () => DESTS.map((d) => ({ slug: d.slug }));
export const generateMetadata = ({ params }: Params) => {
  const d = byId(DESTS, 'slug', params.slug);
  return d ? { title: d.name, description: d.blurb } : {};
};

export default function Destination({ params }: Params) {
  const d = byId(DESTS, 'slug', params.slug);
  if (!d) notFound();
  const trips = TRIPS.filter((t) => t.dest === d.slug), guides = GUIDES.filter((g) => g.dest === d.slug);
  return (
    <>
      <PageHero k={d.img}>
        <div>
          <span className="pill pill-sm pill-white rv">{d.country}</span>
          <h1 className="h-xl" style={{ margin: '18px 0 22px' }}><Split text={d.name} /></h1>
          <p className="rv" style={{ maxWidth: 420, fontSize: 16, color: 'rgba(255,255,255,.86)' }}>{d.blurb}</p>
        </div>
        <div className="pills rv" style={{ gap: 10, alignItems: 'center' }}>
          <span className="pill pill-glass">Best time · {d.season}</span>
          <Link className="btn btn-lime btn-sm" href={`/contact?dest=${d.slug}`}>Book a ride here</Link>
        </div>
      </PageHero>

      <section className="sec">
        <div className="wrap split" style={{ gridTemplateColumns: '1fr 1.15fr', alignItems: 'start' }}>
          <div>
            <h2 className="h-l"><Split text="Why ride | here." /></h2>
            <p className="lead rv" style={{ fontSize: 16, marginTop: 18 }}>{d.about}</p>
            <Link className="btn btn-ink rv" href={`/contact?dest=${d.slug}`} style={{ marginTop: 28 }}>Book a ride here</Link>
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
                Choose a tour, open details, or book — we hold a spot free and confirm within a week.
              </p>
            </div>
            <Link className="btn btn-line rv" href="/trips">See all trips</Link>
          </div>
          <div className="dest-rail">
            {trips.map((t) => <DestTourCard key={t.slug} t={t} />)}
            <Link className="dest-tour dest-tour-ask" href={`/contact?dest=${d.slug}`}>
              <span className="h-s">Private week in {d.name}</span>
              <span>Different dates or a private group? Tell us what you need.</span>
              <span className="btn btn-ink btn-sm">Book a private week</span>
            </Link>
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
