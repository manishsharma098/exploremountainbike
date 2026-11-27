import Dive from '@/components/Dive';
import Activities from '@/components/Activities';
import { Split } from '@/components/ui';

export const metadata = { title: 'Experiences', description: 'Mountain biking, gravel, road cycling and bikepacking.' };

export default function Experiences() {
  return (
    <>
      <Dive />
      <section className="acts acts-light">
        <div className="wrap">
          <div className="sec-head"><div>
            <h2 className="h-l"><Split text="Choose your ride." /></h2>
            <p className="lead rv">Mountain biking, gravel, road and bikepacking. Eight ways into the same mountains.</p>
          </div></div>
          <Activities />
        </div>
      </section>
    </>
  );
}
