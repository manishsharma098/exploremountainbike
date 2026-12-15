import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOGS, CLUSTERS, blogBySlug, blogMeta, blogPath, blogSchemas, relatedBlogs } from '@/data/blogs';
import { ArticleBody, ArticleToc, Rich } from '@/components/ArticleBody';
import { JsonLd } from '@/components/JsonLd';
import { Crumbs } from '@/components/Crumbs';
import { PageHero, Split, StoryCard } from '@/components/ui';
import { dest } from '@/lib/data';
import { readingMinutes } from '@/lib/prose';
import { SITE_NAME, publishedIso } from '@/lib/seo';

type Params = { params: { slug: string } };

export const generateStaticParams = () => BLOGS.map((b) => ({ slug: b.slug }));

export const generateMetadata = ({ params }: Params) => {
  const blog = blogBySlug(params.slug);
  return blog ? blogMeta(blog) : {};
};

export default function Post({ params }: Params) {
  const blog = blogBySlug(params.slug);
  if (!blog) notFound();
  const places = (blog.places || []).map((slug) => dest(slug)).filter((d) => !!d);
  const cluster = CLUSTERS.find((item) => item.id === blog.cluster);
  const published = publishedIso(blog.date);
  const updated = blog.updated ? publishedIso(blog.updated) : undefined;
  const longTitle = blog.title.length > 48;
  return (
    <>
      {blogSchemas(blog).map((data) => <JsonLd key={String((data as { '@type'?: string })['@type'])} data={data} />)}
      <PageHero k={blog.img} alt={blog.imageAlt} style={{ height: '92vh' }}>
        <div>
          <Crumbs items={[
            { name: 'Home', path: '/' },
            { name: 'Journal', path: '/blog' },
            { name: blog.title, path: blogPath(blog.slug) },
          ]} />
          <h1 className={longTitle ? 'h-l' : 'h-xl'} style={{ maxWidth: 920 }}><Split text={blog.title} /></h1>
          <p className="rv" style={{ maxWidth: 560, margin: '22px 0', fontSize: 16, color: 'rgba(255,255,255,.86)' }}>{blog.excerpt}</p>
          <div className="pills rv">
            <span className="pill pill-sm pill-lime">{blog.cat}</span>
            {published && <time className="pill pill-sm pill-glass" dateTime={published}>{blog.date}</time>}
          </div>
        </div>
      </PageHero>
      <article className="article wrap">
        <p className="byline">
          <span>Written by {SITE_NAME}</span>
          {published && <time dateTime={published}>Published {blog.date}</time>}
          {updated && updated !== published && <time dateTime={updated}>Updated {blog.updated}</time>}
          <span>{readingMinutes(blog)} min read</span>
        </p>
        <ArticleToc body={blog.body} extra={blog.faqs?.length ? [{ id: 'article-faq', text: 'Common questions' }] : []} />
        <ArticleBody body={blog.body} />
        {blog.faqs && blog.faqs.length > 0 && (
          <section className="article-faq" aria-labelledby="article-faq">
            <h2 id="article-faq">Common questions</h2>
            {blog.faqs.map((faq) => (
              <div key={faq.q}>
                <h3>{faq.q}</h3>
                <p><Rich text={faq.a} /></p>
              </div>
            ))}
          </section>
        )}
        {places.length > 0 && (
          <p className="rv">
            {places.length === 1 ? 'Plan this place: ' : 'Places in this guide: '}
            {places.map((d, i) => (
              <span key={d!.slug}>
                {i > 0 && ' · '}
                <Link href={`/destinations/${d!.slug}`}>{d!.linkLabel}</Link>
              </span>
            ))}
          </p>
        )}
        {cluster && (
          <p className="rv">
            More in this series: <Link href={`/blog#${cluster.id}`}>{cluster.title}</Link>
          </p>
        )}
        <div className="btns rv">
          <Link className="btn btn-line btn-sm" href="/blog">All guides</Link>
          <Link className="btn btn-lime btn-sm" href={places[0] ? `/contact?dest=${places[0].slug}` : '/contact'}>Plan a ride</Link>
        </div>
      </article>
      <div className="wrap"><div className="divider" /></div>
      <section className="sec" style={{ paddingTop: 100 }}>
        <div className="wrap">
          <h2 className="h-l" style={{ marginBottom: 48 }}><Split text="Keep reading" /></h2>
          <div className="story-grid">{relatedBlogs(blog.slug).map((p) => <StoryCard key={p.slug} p={p} excerpt />)}</div>
        </div>
      </section>
    </>
  );
}
