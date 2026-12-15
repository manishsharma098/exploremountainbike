import { Suspense } from 'react';
import { ContactForm, Faq } from '@/components/Interactive';
import Link from 'next/link';
import { Crumbs } from '@/components/Crumbs';
import { Img, Split } from '@/components/ui';
import { JsonLd } from '@/components/JsonLd';
import { FAQ, SITE } from '@/lib/data';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  '/contact',
  'Plan a Mountain Bike Tour',
  'Plan a mountain bike tour or cycling holiday. Tell us the dates and how you like to ride.',
);

export default function Contact() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(([name, text]) => ({
      '@type': 'Question',
      name,
      acceptedAnswer: { '@type': 'Answer', text },
    })),
  };

  return (
    <>
      <JsonLd data={faqLd} />
      <section className="contact">
        <div className="wrap"><div className="contact-grid">
          <div>
            <Crumbs items={[{ name: 'Home', path: '/' }, { name: 'Plan a ride', path: '/contact' }]} />
            <h1 className="h-l"><Split text="Tell us how | you want | to ride." /></h1>
            <p className="lead rv">Pick a destination and tour, send a few lines, and we hold a spot for free. A planner replies within a day with dates and price. If you are still choosing, read <Link href="/blog/how-to-choose-a-mountain-bike-trip">how to choose a mountain bike trip</Link>.</p>
            <Suspense fallback={null}><ContactForm /></Suspense>
          </div>
          <div className="pin-center">
            <div className="contact-side rv">
              <div className="im"><Img k="hero-valley" priority sizes="(max-width: 809px) 100vw, 40vw" /><span className="pill pill-sm pill-lime">Three ride ideas within a day</span></div>
              <div className="info">
                <div><i /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
                <div><i />We reply within a day, Monday to Saturday</div>
                <div><i />Zurich and Interlaken, by appointment</div>
              </div>
            </div>
          </div>
        </div></div>
      </section>
      <section className="wrap">
        <div className="faq">
          <div className="pin-center">
            <div>
              <h2 className="h-l"><Split text="Questions, | answered." /></h2>
              <p className="lead rv">The things people ask most before they book. Anything else, write to us and a planner replies within a day.</p>
              <a className="btn btn-ink rv" href={`mailto:${SITE.email}`}>Email a planner</a>
            </div>
          </div>
          <Faq />
        </div>
      </section>
    </>
  );
}
