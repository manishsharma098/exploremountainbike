import Link from 'next/link';
import { BLOGS, CLUSTERS, blogIndexSchema, journalMeta } from '@/data/blogs';
import { JsonLd } from '@/components/JsonLd';
import { Crumbs } from '@/components/Crumbs';
import { Img, Split, StoryCard } from '@/components/ui';
import { crumbList } from '@/lib/seo';

export const metadata = journalMeta;

export default function BlogIndex() {
  const [featured, ...rest] = BLOGS;
  if (!featured) return null;
  const loose = rest.filter((post) => !post.cluster);
  return (
    <>
      <JsonLd data={crumbList([{ name: 'Home', path: '/' }, { name: 'Journal', path: '/blog' }])} />
      <JsonLd data={blogIndexSchema()} />
      <section className="sec" style={{ paddingTop: 200, paddingBottom: 80 }}>
        <div className="wrap">
          <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Journal', path: '/blog' }]} />
          <div className="sec-head"><div>
            <h1 className="h-xl"><Split text="Field notes." /></h1>
            <p className="lead rv">Guides to Dolomites cycling tours, mountain bike adventures and retreats, plus notes from the rides.</p>
          </div></div>
          <Link className="featured rv" href={`/blog/${featured.slug}`}>
            <div className="im"><Img k={featured.img} alt={featured.imageAlt} priority sizes="(max-width: 809px) 100vw, 60vw" /></div>
            <div>
              <div className="meta"><span className="pill pill-sm pill-lime">{featured.cat}</span><span className="pill pill-sm pill-line">{featured.date}</span></div>
              <h2 className="h-l">{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <span className="btn btn-ink">Read the guide</span>
            </div>
          </Link>
        </div>
      </section>
      {CLUSTERS.map((cluster) => {
        const posts = rest.filter((post) => post.cluster === cluster.id);
        return (
          <section className="sec" id={cluster.id} key={cluster.id} style={{ paddingTop: 20 }}>
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <h2 className="h-l"><Split text={cluster.title} /></h2>
                  <p className="lead rv cluster-note">{cluster.text}</p>
                </div>
                <Link className="btn btn-line rv" href={cluster.href}>{cluster.cta}</Link>
              </div>
              {posts.length > 0 && (
                <div className="story-grid" style={{ rowGap: 56 }}>{posts.map((post) => <StoryCard key={post.slug} p={post} excerpt />)}</div>
              )}
            </div>
          </section>
        );
      })}
      {loose.length > 0 && (
        <section className="sec" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <h2 className="h-s rv" style={{ marginBottom: 28 }}>More from the road</h2>
            <div className="story-grid" style={{ rowGap: 56 }}>{loose.map((post) => <StoryCard key={post.slug} p={post} excerpt />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
