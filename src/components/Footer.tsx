import Link from 'next/link';
import { SITE, LINKS, DESTS, PHOTO_CREDITS } from '@/lib/data';
import { Arrow, Img, Split } from './ui';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bg"><Img k="footer" alt="Rider with a mountain bike and alpine peaks" /></div>
      <div className="footer-main">
        <h2 className="h-xl"><Split text="See you on the road." /></h2>
        <div className="col">
          <Link className="btn btn-lime btn-sm" href="/contact">Plan a ride <Arrow /></Link>
          <a className="btn btn-glass btn-sm" href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </div>
      <nav className="footer-places" aria-label="Places">
        {DESTS.map((d) => (
          <Link key={d.slug} href={`/destinations/${d.slug}`}>{d.name}</Link>
        ))}
      </nav>
      <div className="footer-bar">
        <nav>
          {LINKS.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
          <Link href="/contact">Plan a ride</Link>
        </nav>
        <span>© {SITE.year} {SITE.brand}. Rides in the Alps.</span>
      </div>
      <p className="photo-credits">
        Photos via{' '}
        <a href="https://unsplash.com/?utm_source=explore_mountain_bike&utm_medium=referral" target="_blank" rel="noopener">Unsplash</a>
        {' · '}
        {PHOTO_CREDITS.map((p, i) => (
          <span key={p.href}>
            {i > 0 && ', '}
            <a href={`${p.href}?utm_source=explore_mountain_bike&utm_medium=referral`} target="_blank" rel="noopener">{p.name}</a>
          </span>
        ))}
        {' '}and other photographers on Unsplash.
      </p>
    </footer>
  );
}
