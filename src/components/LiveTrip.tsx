import Link from 'next/link';
import { LIVE_TOURS, displayTitle, liveMoney, livePlace, type LiveTour } from '@/lib/liveTours';
import { LiveTourCard, PageHero, Split } from './ui';

export default function LiveTrip({ t }: { t: LiveTour }) {
  const title = displayTitle(t.title);
  const place = livePlace(t);
  const more = LIVE_TOURS.filter((x) => x.slug !== t.slug).slice(0, 3);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: title,
    description: `${title}${place ? ` in ${place}` : ''}${t.duration ? `. ${t.duration}.` : ''}`,
    image: t.image || undefined,
    touristType: 'Cycling',
    offers: t.price != null && t.bookUrl
      ? { '@type': 'Offer', price: t.price, priceCurrency: t.currency || 'EUR', url: t.bookUrl, availability: 'https://schema.org/InStock' }
      : undefined,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero src={t.image} alt={title}>
        <div>
          <p className="small rv" style={{ marginBottom: 14, opacity: 0.9 }}>{place}</p>
          <h1 className="h-xl"><Split text={title} /></h1>
          <p className="rv" style={{ maxWidth: 520, margin: '22px 0', fontSize: 16, color: 'rgba(255,255,255,.86)' }}>
            {t.duration ? `${t.duration}. ` : ''}
            {t.reviews ? `${t.rating?.toFixed(1) ?? ''} from ${t.reviews.toLocaleString('en-GB')} reviews. ` : ''}
            Price shown is the operator price. You book on the next page.
          </p>
          <div className="pills rv">
            {t.duration ? <span className="pill pill-sm pill-lime">{t.duration}</span> : null}
            {t.rating != null ? <span className="pill pill-sm pill-glass">{t.rating.toFixed(1)} / 5</span> : null}
            {t.price != null ? <span className="pill pill-sm pill-glass">from {liveMoney(t)}</span> : null}
          </div>
        </div>
        {t.bookUrl ? (
          <a className="btn btn-lime rv" href={t.bookUrl} target="_blank" rel="noopener noreferrer">Book this ride</a>
        ) : null}
      </PageHero>

      <section className="sec gallery-sec">
        <div className="wrap split trip-split">
          <div className="im rv">
            {t.image ? <img className="cover" src={t.image} alt={title} /> : null}
          </div>
          <div className="side rv trip-about">
            <h2 className="h-s">What you are booking</h2>
            <p>
              {title}{place ? ` — ${place}` : ''}.
              {t.duration ? ` The ride runs about ${t.duration}.` : ''}
              {' '}The price on this page is for display. The booking page confirms the final price.
            </p>
            <ul className="trip-includes">
              {t.duration ? <li>{t.duration}</li> : null}
              {place ? <li>{place}</li> : null}
              {t.reviews ? <li>{t.rating?.toFixed(1)} from {t.reviews.toLocaleString('en-GB')} reviews</li> : null}
              <li>Book with the operator — no payment on this site</li>
            </ul>
            {t.bookUrl ? (
              <a className="btn btn-ink btn-sm trip-about-book" href={t.bookUrl} target="_blank" rel="noopener noreferrer">Book this ride</a>
            ) : null}
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="price-band rv">
          <div>
            <b>{t.price != null ? liveMoney(t) : 'See price'}<small>{t.price != null ? 'from / person' : ''}</small></b>
            <p>Shown price comes from the tour operator. Open the booking page for what is included and the final amount.</p>
          </div>
          <div className="btns">
            {t.bookUrl ? <a className="btn btn-lime btn-sm" href={t.bookUrl} target="_blank" rel="noopener noreferrer">Book this ride</a> : null}
            <Link className="btn btn-line btn-sm" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.2)' }} href="/trips">All trips</Link>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="h-l"><Split text="Keep exploring." /></h2>
              <Link className="btn btn-line rv" href="/trips">See all trips</Link>
            </div>
            <div className="trip-grid g3">{more.map((x) => <LiveTourCard key={x.slug} t={x} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
