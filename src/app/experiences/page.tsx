import dynamic from 'next/dynamic';
import Link from 'next/link';
import Activities from '@/components/Activities';
import { Crumbs } from '@/components/Crumbs';
import { Split } from '@/components/ui';
import { pageMeta } from '@/lib/seo';

const Dive = dynamic(() => import('@/components/Dive'), {
  ssr: false,
  loading: () => <section className="dive dive-skeleton" aria-hidden="true" />,
});

export const metadata = pageMeta(
  '/experiences',
  'Mountain Biking Holidays',
  'Compare mountain biking holidays with downhill, gravel, road and bikepacking, then match a place and a pace.',
);

export default function Experiences() {
  return (
    <>
      <Dive />
      <section className="acts acts-light">
        <div className="wrap">
          <div className="sec-head"><div>
            <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Experiences', path: '/experiences' }]} />
            <h1 className="h-l"><Split text="Mountain biking, | gravel and road." /></h1>
            <p className="lead rv">Mountain biking holidays and trail days. Eight ways into the same mountains.</p>
            <p className="rv inline-links" style={{ marginTop: 18 }}>
              <Link href="/blog/beginners-guide-to-mountain-biking-holidays">Beginner’s guide</Link>
              {' · '}
              <Link href="/blog/how-to-choose-a-mountain-bike-trip">Choose a trip</Link>
              {' · '}
              <Link href="/blog/how-to-choose-a-mountain-bike-retreat">Retreat weeks</Link>
            </p>
          </div></div>
          <Activities />
        </div>
      </section>
    </>
  );
}
