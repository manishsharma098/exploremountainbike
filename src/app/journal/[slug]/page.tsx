import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Split, StoryCard } from '@/components/ui';
import { POSTS, POST_BODY, byId } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

type Params = { params: { slug: string } };

export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export const generateMetadata = ({ params }: Params) => {
  const p = byId(POSTS, 'slug', params.slug);
  return p ? pageMeta(`/journal/${p.slug}`, p.title, p.excerpt) : {};
};

export default function Post({ params }: Params) {
  const p = byId(POSTS, 'slug', params.slug);
  if (!p) notFound();
  const more = POSTS.filter((x) => x !== p).slice(0, 3);
  return (
    <>
      <PageHero k={p.img} style={{ height: '92vh' }}>
        <div>
          <h1 className="h-xl" style={{ maxWidth: 900 }}><Split text={p.title} /></h1>
          <p className="rv" style={{ maxWidth: 460, margin: '22px 0', fontSize: 16, color: 'rgba(255,255,255,.86)' }}>{p.excerpt}</p>
          <div className="pills rv"><span className="pill pill-sm pill-lime">{p.cat}</span><span className="pill pill-sm pill-glass">{p.date}</span></div>
        </div>
      </PageHero>
      <article className="article wrap">
        {POST_BODY.map((b, i) => (
          <div key={i}>{b.h && <h2 className="rv">{b.h}</h2>}<p className="rv">{b.p}</p></div>
        ))}
        <div className="btns rv">
          <Link className="btn btn-line btn-sm" href="/journal">Back to the journal</Link>
          <Link className="btn btn-lime btn-sm" href="/contact">Plan a ride</Link>
        </div>
      </article>
      <div className="wrap"><div className="divider" /></div>
      <section className="sec" style={{ paddingTop: 100 }}>
        <div className="wrap">
          <h2 className="h-l" style={{ marginBottom: 48 }}><Split text="Keep reading" /></h2>
          <div className="story-grid">{more.map((x) => <StoryCard key={x.slug} p={x} excerpt />)}</div>
        </div>
      </section>
    </>
  );
}
