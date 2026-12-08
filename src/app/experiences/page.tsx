import dynamic from 'next/dynamic';
import Activities from '@/components/Activities';
import { Split } from '@/components/ui';
import { pageMeta } from '@/lib/seo';

const Dive = dynamic(() => import('@/components/Dive'), {
  ssr: false,
  loading: () => <section className="dive dive-skeleton" aria-hidden="true" />,
});

export const metadata = pageMeta(
  '/experiences',
  'Mountain Biking, Gravel and Road',
  'Mountain biking, downhill, gravel, road cycling and bikepacking. Pick how you want to ride.',
);

export default function Experiences() {
  return (
    <>
      <Dive />
      <section className="acts acts-light">
        <div className="wrap">
          <div className="sec-head"><div>
            <h1 className="h-l"><Split text="Mountain biking, | gravel and road." /></h1>
            <p className="lead rv">Cycling holidays and trail days. Eight ways into the same mountains.</p>
          </div></div>
          <Activities />
        </div>
      </section>
    </>
  );
}
