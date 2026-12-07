import { LiveTourCard, PageHero, Split, TripCard } from '@/components/ui';
import { TRIPS, ACTIVITIES } from '@/lib/data';
import { LIVE_TOURS } from '@/lib/liveTours';

export const metadata = { title: 'Trips', description: 'Cycling and mountain bike tours you can book, plus rides we plan ourselves.' };

export default function Trips() {
  return (
    <>
      <PageHero k="hero-lakes">
        <h1 className="h-xl"><Split text="Rides you | can book." /></h1>
        <div className="phero-side rv">
          <p>Live cycling tours from the catalogue, with the price and time shown up front. Book on the operator page.</p>
          <div className="pills">
            <span className="pill pill-sm pill-lime">{LIVE_TOURS.length} live tours</span>
            <span className="pill pill-sm pill-glass">{ACTIVITIES.length} activities</span>
            <span className="pill pill-sm pill-glass">{TRIPS.length} rides we plan</span>
          </div>
        </div>
      </PageHero>

      <section className="sec" style={{ paddingTop: 120 }}>
        <div className="wrap">
          <div className="trip-grid">{LIVE_TOURS.map((t) => <LiveTourCard key={t.slug} t={t} />)}</div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-l"><Split text="Rides we plan." /></h2>
          </div>
          <div className="trip-grid">{TRIPS.map((t) => <TripCard key={t.slug} t={t} />)}</div>
        </div>
      </section>
    </>
  );
}
