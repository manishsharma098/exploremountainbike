import Link from 'next/link';
import { notFound } from 'next/navigation';
import LiveTrip from '@/components/LiveTrip';
import { BookButton, TripBook } from '@/components/TripBook';
import { GuideCard, Img, PageHero, Split, TripCard, Who } from '@/components/ui';
import { TRIPS, REVIEWS, fmtPrice, byId, dest, guide } from '@/lib/data';
import { LIVE_TOURS, displayTitle, liveBySlug, livePlace } from '@/lib/liveTours';

const DATES = [
  { start: 'Jun 8, 2027', end: 'Jun 16, 2027', spots: 3 },
  { start: 'Jul 13, 2027', end: 'Jul 21, 2027', spots: 6 },
  { start: 'Sep 6, 2027', end: 'Sep 14, 2027', spots: 0 },
];

const INCLUDED = [
  'Stays and most meals',
  'Local transfers and guide',
  'Route support where needed',
  'Small group — 8 riders max',
];

type Params = { params: { slug: string } };

export const generateStaticParams = () => {
  const slugs = new Set<string>([...TRIPS.map((t) => t.slug), ...LIVE_TOURS.map((t) => t.slug)]);
  return [...slugs].map((slug) => ({ slug }));
};

export const generateMetadata = ({ params }: Params) => {
  const t = byId(TRIPS, 'slug', params.slug);
  if (t) return { title: t.name, description: t.blurb };
  const live = liveBySlug(params.slug);
  if (!live) return {};
  const title = displayTitle(live.title);
  return { title, description: `${title}${livePlace(live) ? ` in ${livePlace(live)}` : ''}.` };
};

export default function Trip({ params }: Params) {
  const t = byId(TRIPS, 'slug', params.slug);
  if (!t) {
    const live = liveBySlug(params.slug);
    if (!live) notFound();
    return <LiveTrip t={live} />;
  }
  const d = dest(t.dest)!, g = guide(t.guide)!;
  const r = REVIEWS.find((x) => x.trip === t.name) || REVIEWS[0];
  const i = TRIPS.indexOf(t);
  const more = [1, 2, 3].map((n) => TRIPS[(i + n + 4) % TRIPS.length]);

  return (
    <TripBook tripName={t.name} tripSlug={t.slug} destName={d.name} price={t.price} days={t.days} dates={DATES}>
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
        <BookButton className="btn btn-lime rv">Book this ride</BookButton>
      </PageHero>

      <section className="sec gallery-sec">
        <div className="wrap split trip-split">
          <div className="im rv"><Img k={t.gallery} sizes="(max-width: 809px) 100vw, 50vw" quality={60} /></div>
          <div className="side rv trip-about">
            <h2 className="h-s">What you are booking</h2>
            <p>{t.blurb} Based in {t.place}, with a local guide who rides this route all season.</p>
            <ul className="trip-includes">
              {INCLUDED.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="pills">
              <span className="pill pill-sm pill-ink">Real route</span>
              <span className="pill pill-sm pill-lime">{d.name}</span>
            </div>
            <BookButton className="btn btn-ink btn-sm trip-about-book">Book this ride</BookButton>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap split trip-days-split">
          <div>
            <h2 className="h-l"><Split text="How the days unfold." /></h2>
            <p className="lead rv" style={{ fontSize: 16, margin: '18px 0 26px' }}>A rough outline. Every trip is reshaped around your dates, your pace and who is coming with you.</p>
            <BookButton className="btn btn-ink rv trip-about-book">Pick dates & book</BookButton>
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
          <div>
            <b>{fmtPrice(t.price)}<small>per person</small></b>
            <p>Stays, transfers, guides and most meals included. Bike hire can be added. Groups of eight or fewer. Book here — no payment until a planner confirms.</p>
          </div>
          <div className="btns">
            <BookButton className="btn btn-lime btn-sm">Book this ride</BookButton>
            <Link className="btn btn-line btn-sm" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.2)' }} href="/trips">All trips</Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><div>
            <h2 className="h-l"><Split text="Pick your dates." /></h2>
            <p className="lead rv" style={{ fontSize: 16 }}>Choose a departure, then hold a spot free. Confirm with a deposit within a week — same flow as a tour booking page.</p>
          </div></div>
          {DATES.map((row) => (
            <div className={`date-row rv ${row.spots ? '' : 'full'}`} key={row.start}>
              <div className="d">{row.start}<small>to</small><span>{row.end}</span></div>
              <div className="r">
                <span className="pill pill-sm pill-line">{row.spots} spots left</span>
                <span className={`pill pill-sm ${row.spots ? 'pill-lime' : 'pill-line'}`}>{row.spots === 0 ? 'Full' : row.spots < 5 ? 'Few spots' : 'Open'}</span>
                <BookButton className="btn btn-ink" date={row.start} disabled={row.spots === 0}>
                  {row.spots ? 'Hold a spot' : 'Full'}
                </BookButton>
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
    </TripBook>
  );
}
