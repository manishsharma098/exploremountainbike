import dynamic from 'next/dynamic';
import Link from 'next/link';
import LazyMount from '@/components/LazyMount';
import { Arrow, Split, StoryCard } from '@/components/ui';
import { POSTS } from '@/lib/data';

const FlyHero = dynamic(() => import('@/components/home/FlyHero'), {
  ssr: false,
  loading: () => <section className="fly fly-skeleton" aria-hidden="true" />,
});
const TripStack = dynamic(() => import('@/components/home/TripStack'), { ssr: false });
const TrailMap = dynamic(() => import('@/components/home/TrailMap'), { ssr: false });
const Postcards = dynamic(() => import('@/components/home/Postcards'), { ssr: false });
const Reviews = dynamic(() => import('@/components/home/Reviews'), { ssr: false });
const Activities = dynamic(() => import('@/components/Activities'), { ssr: false });

export default function Home() {
  return (
    <>
      <FlyHero />

      <section className="stack-sec" id="how">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-l"><Split text="Pick your ride." /></h2>
              <p className="lead rv">Ten cycling trips, from lakeside roads to high singletrack. Scroll the stack and stop at the one that fits your legs.</p>
            </div>
            <Link className="btn btn-ink rv" href="/trips">See all ten trips</Link>
          </div>
          <LazyMount minHeight={720}>
            <TripStack />
          </LazyMount>
        </div>
      </section>

      <LazyMount minHeight={900} rootMargin="600px 0px">
        <TrailMap />
      </LazyMount>

      <section className="acts">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-l"><Split text="Choose your ride." /></h2>
              <p className="lead rv">Mountain biking, gravel, road and bikepacking. Eight ways into the same mountains.</p>
            </div>
            <Link className="btn btn-lime rv" href="/experiences">See every experience</Link>
          </div>
          <LazyMount minHeight={480}>
            <Activities />
          </LazyMount>
        </div>
      </section>

      <section className="cards-sec">
        <div className="wrap">
          <h2 className="h-l"><Split text="Notes from the road." /></h2>
          <p className="lead rv">Drag them around. Each one came home with someone who is already planning the next ride.</p>
          <LazyMount minHeight={360}>
            <Postcards />
          </LazyMount>
        </div>
      </section>

      <section className="sec field-notes">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-l"><Split text="Field notes." /></h2>
            <Link className="btn btn-line rv" href="/journal">Read the journal</Link>
          </div>
          <div className="story-grid">{POSTS.slice(0, 3).map((p) => <StoryCard key={p.slug} p={p} excerpt />)}</div>
        </div>
      </section>

      <section className="reviews">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-l"><Split text="Sent home tired." /></h2>
              <p className="lead rv">Notes from riders who came back dusty, happy and already looking at the next col.</p>
            </div>
            <Link className="btn btn-lime rv" href="/contact">Plan a ride</Link>
          </div>
        </div>
        <LazyMount minHeight={320}>
          <Reviews />
        </LazyMount>
      </section>

      <section className="cta">
        <div className="cta-glow" />
        <div className="wrap">
          <h2 className="h-xl"><Split text="Ride this season." /></h2>
          <p className="lead rv">Tell us when you are free and how you like to ride. We reply within a day with three trips that fit.</p>
          <div className="btns rv">
            <Link className="btn btn-lime" href="/contact">Plan a ride <Arrow /></Link>
            <Link className="btn btn-ghost" href="/trips">Browse trips <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
