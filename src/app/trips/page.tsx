import { Suspense } from 'react';
import Link from 'next/link';
import TripsBrowse from '@/components/TripsBrowse';
import { Crumbs } from '@/components/Crumbs';
import { PageHero, Split } from '@/components/ui';
import { LIVE_TOURS } from '@/lib/liveTours';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  '/trips',
  'Cycling Trips and E-Bike Tours',
  'Browse cycling trips and e-bike tours with live prices, including Barcelona. Alpine mountain bike weeks start on the destination pages.',
);

export default function Trips() {
  return (
    <>
      <PageHero k="hero-lakes" style={{ height: '58vh', minHeight: 380 }}>
        <div>
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Trips', path: '/trips' }]} />
          <h1 className="h-xl"><Split text="Cycling tours | you can | book." /></h1>
        </div>
        <div className="phero-side rv">
          <p>Live cycling tours from the catalogue, including e-bike rides. Book on the operator page. Alpine mountain bike weeks are planned from the destination pages.</p>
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

      <section className="sec" style={{ paddingTop: 10 }}>
        <div className="wrap trip-intent">
          <h2 className="h-s">Mountain bike trips, and e-bike tours</h2>
          <p>An alpine mountain bike trip — the Dolomites, Zermatt, Lauterbrunnen — starts on a destination page, not in this catalogue. This list is the operator’s rides, with the operator’s price. Some are e-bike tours. Some are mountain bike tours in other cities. Read the place before you book.</p>
          <p><Link href="/destinations/dolomites">Dolomites cycling tours</Link> are the Italian mountain week. <Link href="/blog/best-mountain-bike-adventures-in-europe">Mountain bike adventures</Link> compares the alpine weeks. <Link href="/blog/how-to-choose-a-mountain-bike-trip">How to choose a trip</Link> is the short version.</p>
          <h3>E-bike tours in Barcelona</h3>
          <p>These catalogue listings are city e-bike rides in Barcelona. They are not electric mountain bike holidays in the Dolomites.</p>
          <ul>
            <li><Link href="/trips/private-barcelona-e-bike-food-culture-tour">Private Barcelona e-bike, food and culture tour</Link></li>
            <li><Link href="/trips/barcelona-private-bike-ebike-tour-sagrada-familia-tickets">Barcelona private bike and e-bike tour</Link></li>
            <li><Link href="/trips/barcelona-e-private-bike-tour">Barcelona e-bike private tour</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
