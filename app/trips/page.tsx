import { PageHero, Split, TripCard } from '@/components/ui';
import { TRIPS, ACTIVITIES } from '@/lib/data';

export const metadata = { title: 'Trips', description: 'Ten cycling trips in the Alps and the Dolomites.' };

export default function Trips() {
  return (
    <>
      <PageHero k="hero-lakes">
        <h1 className="h-xl"><Split text="Ten rides | worth the legs." /></h1>
        <div className="phero-side rv">
          <p>Groups of eight at most, local guides, and every route ridden before we sell it.</p>
          <div className="pills">
            <span className="pill pill-sm pill-lime">{TRIPS.length} trips</span>
            <span className="pill pill-sm pill-glass">{ACTIVITIES.length} activities</span>
            <span className="pill pill-sm pill-glass">4 to 9 days</span>
          </div>
        </div>
      </PageHero>
      <section className="sec" style={{ paddingTop: 120 }}>
        <div className="wrap"><div className="trip-grid">{TRIPS.map((t) => <TripCard key={t.slug} t={t} />)}</div></div>
      </section>
    </>
  );
}
