import { Suspense } from 'react';
import TripsBrowse from '@/components/TripsBrowse';
import { PageHero, Split } from '@/components/ui';
import { LIVE_TOURS } from '@/lib/liveTours';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  '/trips',
  'Live Cycling Tours You Can Book',
  'Book live cycling tours and e-bike rides. See the place, the time and the price, then continue on the operator page.',
);

export default function Trips() {
  return (
    <>
      <PageHero k="hero-lakes" style={{ height: '58vh', minHeight: 380 }}>
        <h1 className="h-xl"><Split text="Mountain bike | tours you | can book." /></h1>
        <div className="phero-side rv">
          <p>Live cycling tours from the catalogue, with the price and time shown up front. Book on the operator page.</p>
          <div className="pills">
            <span className="pill pill-sm pill-lime">{LIVE_TOURS.length} live tours</span>
          </div>
        </div>
      </PageHero>

      <section className="sec trips-sec">
        <div className="wrap">
          <Suspense fallback={<div className="trip-grid" />}>
            <TripsBrowse />
          </Suspense>
        </div>
      </section>
    </>
  );
}
