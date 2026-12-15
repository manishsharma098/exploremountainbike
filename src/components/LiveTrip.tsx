import Link from 'next/link';
import {
  LIVE_TOURS,
  displayTitle,
  liveCategoryLabels,
  liveMoney,
  livePlace,
  type LiveTour,
} from '@/lib/liveTours';
import { JsonLd } from './JsonLd';
import { Crumbs } from './Crumbs';
import { absoluteUrl, crumbList } from '@/lib/seo';
import { LiveTourCard, PageHero, Split } from './ui';

export default function LiveTrip({ t }: { t: LiveTour }) {
  const title = displayTitle(t.title);
  const place = livePlace(t);
  const cats = liveCategoryLabels(t);
  const money = liveMoney(t);
  const sameCity = LIVE_TOURS.filter(
    (x) => x.slug !== t.slug && x.city && t.city && x.city.toLowerCase() === t.city.toLowerCase(),
  );
  const more = (sameCity.length ? sameCity : LIVE_TOURS.filter((x) => x.slug !== t.slug)).slice(0, 3);
  const italyNote = (t.country || '').toLowerCase() === 'italy';
  const barcelonaNote = (t.city || '').toLowerCase() === 'barcelona';
  const barcelonaEbike = barcelonaNote && /e-?bike|ebike|e-private/i.test(`${t.title} ${t.slug}`);

  const facts: [string, string][] = [];
  if (place) facts.push(['Location', place]);
  if (t.duration) facts.push(['Duration', t.duration]);
  if (t.rating != null) {
    facts.push(['Rating', t.reviews ? `${t.rating.toFixed(1)} / 5 · ${t.reviews.toLocaleString('en-GB')} reviews` : `${t.rating.toFixed(1)} / 5`]);
  }
  if (money) facts.push(['From', money]);
  if (cats.length) facts.push(['Type', cats.join(' · ')]);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: title,
    description: [title, place, t.duration].filter(Boolean).join(' · '),
    url: absoluteUrl(`/trips/${t.slug}`),
    image: t.image || undefined,
    touristType: 'Cycling',
    offers: t.price != null && t.bookUrl
      ? { '@type': 'Offer', price: t.price, priceCurrency: t.currency || 'EUR', url: t.bookUrl, availability: 'https://schema.org/InStock' }
      : undefined,
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd data={crumbList([
        { name: 'Home', path: '/' },
        { name: 'Trips', path: '/trips' },
        { name: title, path: `/trips/${t.slug}` },
      ])} />
      <PageHero src={t.image} alt={title}>
        <div className="phero-main">
          <Crumbs items={[
            { name: 'Home', path: '/' },
            { name: 'Trips', path: '/trips' },
            { name: title, path: `/trips/${t.slug}` },
          ]} />
          {place ? <p className="small rv" style={{ marginBottom: 14, opacity: 0.9 }}>{place}</p> : null}
          <h1 className="h-xl"><Split text={title} /></h1>
          <div className="pills rv" style={{ marginTop: 22 }}>
            {t.duration ? <span className="pill pill-sm pill-lime">{t.duration}</span> : null}
            {t.rating != null ? <span className="pill pill-sm pill-glass">{t.rating.toFixed(1)} / 5</span> : null}
            {money ? <span className="pill pill-sm pill-glass">from {money}</span> : null}
          </div>
          {t.bookUrl ? (
            <a className="btn btn-lime rv phero-book" href={t.bookUrl} target="_blank" rel="noopener noreferrer">Book this ride</a>
          ) : null}
        </div>
      </PageHero>

      <section className="sec gallery-sec">
        <div className="wrap split trip-split">
          <div className="im rv">
            {t.image ? <img className="cover" src={t.image} alt={title} loading="lazy" decoding="async" /> : null}
          </div>
          <div className="side rv trip-about">
            <h2 className="h-s">Tour details</h2>
            <ul className="trip-includes">
              {facts.map(([k, v]) => (
                <li key={k}><span className="trip-fact-k">{k}</span>{v}</li>
              ))}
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
            <b>{money || 'See price'}{money ? <small>from / person</small> : null}</b>
            {t.reviews ? (
              <p>{t.rating?.toFixed(1)} / 5 from {t.reviews.toLocaleString('en-GB')} reviews on the operator listing.</p>
            ) : (
              <p>Price and availability are confirmed on the operator booking page.</p>
            )}
          </div>
          <div className="btns">
            {t.bookUrl ? <a className="btn btn-lime btn-sm" href={t.bookUrl} target="_blank" rel="noopener noreferrer">Book this ride</a> : null}
            <Link className="btn btn-line btn-sm" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.2)' }} href="/trips">All trips</Link>
          </div>
        </div>
      </section>

      {(italyNote || barcelonaNote) && (
        <section className="sec" style={{ paddingTop: 0 }}>
          <div className="wrap trip-intent">
            {italyNote && (
              <>
                <h2 className="h-s">This Italy ride, and the Dolomites</h2>
                <p>This page is the operator’s listing for the place in the title. A Dolomites cycling tour is a different week and is not booked here.</p>
                <p>
                  <Link href="/destinations/dolomites">Dolomites cycling tours</Link>
                  {' · '}
                  <Link href="/blog/how-to-plan-a-mountain-bike-holiday-in-italy">How to plan a mountain bike holiday in Italy</Link>
                </p>
              </>
            )}
            {barcelonaNote && (
              <>
                <h2 className="h-s">{barcelonaEbike ? 'An e-bike tour in Barcelona' : 'A bike tour in Barcelona'}</h2>
                <p>This is a Barcelona listing from the live catalogue. It is a city ride, not an alpine electric mountain bike holiday.</p>
                <p><Link href="/trips">All cycling trips</Link></p>
              </>
            )}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="h-l"><Split text={sameCity.length ? `More in ${t.city}.` : 'More rides.'} /></h2>
              <Link className="btn btn-line rv" href="/trips">See all trips</Link>
            </div>
            <div className="trip-grid g3">{more.map((x) => <LiveTourCard key={x.slug} t={x} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
