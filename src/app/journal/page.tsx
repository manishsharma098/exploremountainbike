import Link from 'next/link';
import { Img, Split, StoryCard } from '@/components/ui';
import { POSTS } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  '/journal',
  'Field Notes',
  'Gear, routes and trail notes from mountain bike tours and cycling holidays.',
);

export default function Journal() {
  const [f, ...rest] = POSTS;
  return (
    <>
      <section className="sec" style={{ paddingTop: 200, paddingBottom: 100 }}>
        <div className="wrap">
          <div className="sec-head"><div>
            <h1 className="h-xl"><Split text="Field notes." /></h1>
            <p className="lead rv">Packing lists, routes we keep riding and the odd story from the road.</p>
          </div></div>
          <Link className="featured rv" href={`/journal/${f.slug}`}>
            <div className="im"><Img k={f.img} priority sizes="(max-width: 809px) 100vw, 60vw" /></div>
            <div>
              <div className="meta"><span className="pill pill-sm pill-lime">{f.cat}</span><span className="pill pill-sm pill-line">{f.date}</span></div>
              <h2 className="h-l">{f.title}</h2>
              <p>{f.excerpt}</p>
              <span className="btn btn-ink">Read the story</span>
            </div>
          </Link>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <h2 className="h-s rv" style={{ marginBottom: 28 }}>More from the road</h2>
          <div className="story-grid" style={{ rowGap: 56 }}>{rest.map((p) => <StoryCard key={p.slug} p={p} excerpt />)}</div>
        </div>
      </section>
    </>
  );
}
