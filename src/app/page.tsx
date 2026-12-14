import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Arrow, Img, Split, StoryCard } from '@/components/ui';
import LazyMount from '@/components/LazyMount';
import FlyHero from '@/components/home/FlyHero';
import { BLOGS } from '@/data/blogs';
import { DESTS } from '@/lib/data';
import { DEFAULT_HERO, heroSrc828, heroSrcSet, HERO_SIZES } from '@/lib/heroStart';
import { pageMeta } from '@/lib/seo';

const homeTitle = 'Mountain Bike Tours & Cycling Holidays | Explore Mountain Bike';
const homeDescription = 'Book mountain bike tours, gravel rides, road cycling and bikepacking holidays. Live prices, small groups, and guides who know the trails.';

export const metadata = {
  ...pageMeta('/', homeTitle, homeDescription),
  // Root page does not receive the layout title template.
  title: { absolute: homeTitle },
};

const TripStack = dynamic(() => import('@/components/home/TripStack'), { ssr: false });
const TrailMap = dynamic(() => import('@/components/home/TrailMap'), { ssr: false });
const Postcards = dynamic(() => import('@/components/home/Postcards'), { ssr: false });
const Reviews = dynamic(() => import('@/components/home/Reviews'), { ssr: false });
const Activities = dynamic(() => import('@/components/Activities'), { ssr: false });

const ridePlaces = [...DESTS].sort((a, b) => Number(b.slug === 'dolomites') - Number(a.slug === 'dolomites'));

export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={heroSrc828(DEFAULT_HERO)}
        imageSrcSet={heroSrcSet(DEFAULT_HERO)}
        imageSizes={HERO_SIZES}
        fetchPriority="high"
      />
      <FlyHero />

      <section className="stack-sec" id="how">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-l"><Split text="Pick your ride." /></h2>
              <p className="lead rv">Live mountain bike tours and cycling holidays you can book. Scroll the stack and stop at the one that fits your legs.</p>
            </div>
            <Link className="btn btn-ink rv" href="/trips">See all trips</Link>
          </div>
          <LazyMount minHeight={520}>
            <TripStack />
          </LazyMount>
        </div>
      </section>

      <LazyMount minHeight={640}>
        <TrailMap />
      </LazyMount>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-l"><Split text="Where we ride." /></h2>
              <p className="lead rv">Mountain bike tours and cycling holidays in the Alps. The Dolomites week is the one people ask for first.</p>
            </div>
          </div>
          <div className="dest-grid">
            {ridePlaces.map((d) => (
              <Link className="dcard rv" href={`/destinations/${d.slug}`} key={d.slug}>
                <div className="im"><Img k={d.img} sizes="(max-width: 809px) 50vw, 20vw" /><span className="pill pill-sm pill-white">{d.season}</span></div>
                <b>{d.linkLabel}</b><span>{d.country}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="acts">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="h-l"><Split text="Choose your ride." /></h2>
              <p className="lead rv">Mountain biking, gravel, road and bikepacking. Eight ways into the same mountains.</p>
            </div>
            <Link className="btn btn-lime rv" href="/experiences">See every experience</Link>
          </div>
          <LazyMount minHeight={420}>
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
          <div className="story-grid">{BLOGS.slice(0, 3).map((p) => <StoryCard key={p.slug} p={p} excerpt />)}</div>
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
        <LazyMount minHeight={280}>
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
