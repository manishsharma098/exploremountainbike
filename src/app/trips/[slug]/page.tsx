import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideCard, Img, PageHero, Split, TripCard, Who } from '@/components/ui';
import { TRIPS, REVIEWS, fmtPrice, byId, dest, guide } from '@/lib/data';

const DATES: [string, string, number][] = [['Jun 8, 2027', 'Jun 16, 2027', 3], ['Jul 13, 2027', 'Jul 21, 2027', 6], ['Sep 6, 2027', 'Sep 14, 2027', 0]];

type Params = { params: { slug: string } };

export const generateStaticParams = () => TRIPS.map((t) => ({ slug: t.slug }));
export const generateMetadata = ({ params }: Params) => {
  const t = byId(TRIPS, 'slug', params.slug);
  return t ? { title: t.name, description: t.blurb } : {};
};

export default function Trip({ params }: Params) {
  const t = byId(TRIPS, 'slug', params.slug);
  if (!t) notFound();
  const d = dest(t.dest)!, g = guide(t.guide)!;
  const r = REVIEWS.find((x) => x.trip === t.name) || REVIEWS[0];
  const i = TRIPS.indexOf(t);
  const more = [1, 2, 3].map((n) => TRIPS[(i + n + 4) % TRIPS.length]);

  return (
    <>
      <PageHero k={t.img}>
        <div>
          <p className="small rv" style={{ marginBottom: 14, opacity: 0.9 }}>{d.name} · {d.country}</p>
          <h1 className="h-xl"><Split text={t.name.replace(/ (?=\S+$)/, ' | ')} /></h1>
          <p className="rv" style={{ maxWidth: 520, margin: '22px 0', fontSize: 16, color: 'rgba(255,255,255,.86)' }}>{t.blurb}</p>
          <div className="pills rv">
            <span className="pill pill-sm pill-lime">{t.activity}</span>
            <span className="pill pill-sm pill-glass">{t.days} days</span>
            <span className="pill pill-sm pill-glass">{t.level}</span>
            <span className="pill pill-sm pill-glass">from {fmtPrice(t.price)}</span>
          </div>
        </div>
        <Link className="btn btn-lime rv" href="/contact">Plan this ride</Link>
      </PageHero>

      <section className="sec gallery-sec">
        <div className="wrap split" style={{ gridTemplateColumns: '1.1fr 1fr' }}>
          <div className="im rv"><Img k={t.gallery} sizes="(max-width: 809px) 100vw, 50vw" quality={60} /></div>
          <div className="side rv">
            <p>Photos from the route, taken on our last departure.</p>
            <div className="pills"><span className="pill pill-sm pill-ink">Real route</span><span className="pill pill-sm pill-lime">{d.name}</span></div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap split" style={{ gridTemplateColumns: '1fr 1.4fr' }}>
          <div>
            <h2 className="h-l"><Split text="How the days unfold." /></h2>
            <p className="lead rv" style={{ fontSize: 16, margin: '18px 0 26px' }}>A rough outline. Every trip is reshaped around your dates, your pace and who is coming with you.</p>
            <Link className="btn btn-ink rv" href="/contact">Ask about dates</Link>
          </div>
          <div className="days-card rv">
            <h3>Days 1 to 2</h3>
            <p>Arrive, meet your guide and the group, set the bikes up together and take a short spin close to base. Dinner is on us.</p>
            <h3>The middle days</h3>
            <p>The riding days. One big route a day, shaped by the weather and the light rather than a clock. Afternoons are for a cafe, a lake or nothing at all.</p>
            <h3>The last day</h3>
            <p>A slow morning, a final loop if the legs want it, a long lunch and a transfer timed to your train or flight.</p>
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="price-band rv">
          <div><b>{fmtPrice(t.price)}<small>per person</small></b><p>Stays, transfers, guides and most meals included. Bike hire can be added. Groups of eight or fewer.</p></div>
          <div className="btns">
            <Link className="btn btn-lime btn-sm" href="/contact">Plan this ride</Link>
            <Link className="btn btn-line btn-sm" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.2)' }} href="/trips">All trips</Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><div>
            <h2 className="h-l"><Split text="Pick your dates." /></h2>
            <p className="lead rv" style={{ fontSize: 16 }}>Small groups, so spots go fast. Hold one for free and confirm within a week.</p>
          </div></div>
          {DATES.map(([a, b, n]) => (
            <div className={`date-row rv ${n ? '' : 'full'}`} key={a}>
              <div className="d">{a}<small>to</small><span>{b}</span></div>
              <div className="r">
                <span className="pill pill-sm pill-line">{n} spots left</span>
                <span className={`pill pill-sm ${n ? 'pill-lime' : 'pill-line'}`}>{n === 0 ? 'Full' : n < 5 ? 'Few spots' : 'Open'}</span>
                <Link className="btn btn-ink" href="/contact">Hold a spot</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><div>
            <h2 className="h-l"><Split text="Who you’ll meet." /></h2>
            <p className="lead rv" style={{ fontSize: 16 }}>Your guide on this route, and a word from someone who has already ridden it.</p>
          </div></div>
          <div className="meet">
            <GuideCard g={g} />
            <div className="quote-card rv"><div className="q">“</div><p>{r.text}</p><Who r={r} /></div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-l"><Split text="Keep exploring." /></h2>
            <Link className="btn btn-line rv" href="/trips">See all trips</Link>
          </div>
          <div className="trip-grid g3">{more.map((x) => <TripCard key={x.slug} t={x} />)}</div>
        </div>
      </section>
    </>
  );
}
