import Link from 'next/link';
import { AboutFx } from '@/components/Interactive';
import { Crumbs } from '@/components/Crumbs';
import { GuideCard, Img, Split } from '@/components/ui';
import { DESTS, GUIDES, SITE } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  '/about',
  'Guided Mountain Bike Tours',
  'Guided mountain bike tours in small groups. Eight riders at most, local guides, and no self-guided week under another name.',
);

const STATS = [['10', '', 'routes, each one ridden first'], ['8', '', 'riders at most in a group'], ['24', 'h', 'to reply to every message'], ['0', '', 'coach tours or surprise detours']];
const RULES = [
  ['Small stays only', 'Huts, inns and family guesthouses. A bike cellar, a real breakfast and no lobby big enough to get lost in.', 'Stays'],
  ['Locals lead', 'Every guide rides these roads all season. They know which pass is shut and where the light is best.', 'Guides'],
  ['One big ride a day', 'A col, a descent or a long valley. Then the afternoon belongs to the place.', 'Pace'],
];

export default function About() {
  return (
    <AboutFx>
      <section className="about-hero">
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
          <div className="top">
            <h1 className="h-xl"><Split text="We ride every | route before you | do." /></h1>
            <p className="lead rv">{SITE.brand} is a small team of planners and a long list of alpine guides. If we would not ride it ourselves, we do not sell it.</p>
          </div>
          <div className="collage">
            <div className="c c1" data-speed="-6"><Img k="about1" priority sizes="50vw" /></div>
            <div className="c c2" data-speed="8"><Img k="about2" priority sizes="35vw" /></div>
            <div className="c c3" data-speed="14"><Img k="about3" sizes="20vw" /></div>
            <div className="sticker"><b>40+</b><span>local guides on our call list</span></div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap"><div className="stats-grid">
          {STATS.map(([n, unit, label]) => <div className="stat rv" key={label}><b><span data-count={n}>0</span>{unit}</b><span>{label}</span></div>)}
        </div></div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="h-l"><Split text="Where we go." /></h2>
            <p className="lead rv" style={{ maxWidth: 340, fontSize: 16 }}>Ten places we know by the climbs, not the postcards. Each has a guide who rides there and a season we trust.</p>
          </div>
          <div className="dest-grid">
            {DESTS.map((d) => (
              <Link className="dcard rv" href={`/destinations/${d.slug}`} key={d.slug}>
                <div className="im"><Img k={d.img} sizes="(max-width: 809px) 50vw, 20vw" /><span className="pill pill-sm pill-white">{d.season}</span></div>
                <b>{d.linkLabel}</b><span>{d.country}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><div>
            <h2 className="h-l"><Split text="Meet the locals." /></h2>
            <p className="lead rv" style={{ fontSize: 16, maxWidth: 420 }}>Every trip is led by someone who rides the route all season. They know the shortcuts, the weather and where lunch actually is.</p>
          </div></div>
          <div className="guide-grid">{GUIDES.map((g) => <GuideCard key={g.id} g={g} />)}</div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head"><h2 className="h-l"><Split text="Three rules we never break." /></h2></div>
          <div className="rules">
            {RULES.map(([h, p, tag], i) => (
              <div className="rule rv" key={h}>
                <span className="n">{i + 1}</span>
                <div><div className="h-s">{h}</div><p>{p}</p><span className="pill pill-sm pill-line">{tag}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap trip-intent">
          <h2 className="h-s">How a week is chosen</h2>
          <p>The weeks are guided, capped at eight riders, and rated Easy, Moderate or Hard. <Link href="/blog/guided-or-self-guided-mountain-bike-tours">Guided or self-guided</Link> explains the difference. <Link href="/blog/how-to-choose-a-mountain-bike-trip">How to choose a trip</Link> and <Link href="/blog/how-to-choose-a-mountain-bike-retreat">how to choose a retreat week</Link> are the longer versions. For the Dolomites, start at <Link href="/destinations/dolomites">Dolomites cycling tours</Link>.</p>
        </div>
      </section>
    </AboutFx>
  );
}
