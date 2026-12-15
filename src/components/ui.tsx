import Image, { type ImageProps } from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { Blog } from '@/data/blogs';
import { IMG, fmtPrice, dest, imgAlt, type Trip, type Guide, type Review } from '@/lib/data';
import { displayTitle, liveMoney, livePlace, type LiveTour } from '@/lib/liveTours';

export const Arrow = () => (
  <svg className="arr arr-svg" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Full brand mark — replaces old lime circle + text. */
export const Mark = ({ className = '' }: { className?: string }) => (
  <img
    className={`logo-img ${className}`.trim()}
    src="/logo.webp"
    alt="Explore Mountain Bike"
    width={240}
    height={65}
    decoding="async"
  />
);

/* Fills its positioned parent. */
type ImgProps = {
  k: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
} & Omit<ImageProps, 'src' | 'alt' | 'fill'>;

export const Img = ({ k, alt, priority, sizes = '100vw', className = 'cover', quality, ...rest }: ImgProps) => (
  <Image
    src={IMG(k)}
    alt={alt ?? imgAlt(k)}
    fill
    sizes={sizes}
    quality={quality ?? (priority ? 70 : 62)}
    priority={priority}
    className={className}
    {...rest}
  />
);

/* Masked word-by-word heading reveal. Use "|" for a line break. */
export const Split = ({ text }: { text: string }) => (
  <span data-split="">
    {text.split('|').map((line, li) => (
      <span key={li}>
        {li > 0 && <br />}
        {line.trim().split(/\s+/).map((w, wi) => (
          <span key={wi}>
            {wi > 0 && ' '}
            <span className="split-line" style={{ display: 'inline-block' }}><span>{w}</span></span>
          </span>
        ))}
      </span>
    ))}
  </span>
);

export const TripCard = ({ t }: { t: Trip }) => {
  const d = dest(t.dest)!;
  return (
    <Link className="tcard rv" href={`/trips/${t.slug}`}>
      <div className="im">
        <Img k={t.img} sizes="(max-width: 809px) 100vw, 50vw" />
        <div className="pills">
          <span className="pill pill-sm pill-lime">{t.activity}</span>
          <span className="pill pill-sm pill-glass">{t.days} days</span>
          <span className="pill pill-sm pill-glass">{t.level}</span>
        </div>
      </div>
      <div className="row">
        <div><div className="h-s">{t.name}</div><div className="loc">{d.name} · {d.country}</div></div>
        <span className="price-tag"><small>from</small> {fmtPrice(t.price)}</span>
      </div>
    </Link>
  );
};

/* Destination index rail card: open trip details or book in one step. */
export const LiveTourCard = ({ t }: { t: LiveTour }) => (
  <Link className="tcard rv" href={`/trips/${t.slug}`}>
    <div className="im">
        {t.image ? <img className="cover" src={t.image} alt={displayTitle(t.title)} loading="lazy" decoding="async" /> : <div className="ph cover" />}
      <div className="pills">
        {t.duration ? <span className="pill pill-sm pill-glass">{t.duration}</span> : null}
        {t.rating != null ? <span className="pill pill-sm pill-lime">{t.rating.toFixed(1)}</span> : null}
      </div>
    </div>
    <div className="row">
      <div>
        <div className="h-s">{displayTitle(t.title)}</div>
        <div className="loc">{livePlace(t)}</div>
      </div>
      {t.price != null ? <span className="price-tag"><small>from</small> {liveMoney(t)}</span> : null}
    </div>
  </Link>
);

export const DestTourCard = ({ t }: { t: Trip }) => {
  const d = dest(t.dest)!;
  return (
    <article className="dest-tour">
      <Link className="im" href={`/trips/${t.slug}`}>
        <Img k={t.img} sizes="(max-width: 809px) 78vw, 360px" />
        <div className="pills">
          <span className="pill pill-sm pill-lime">{t.activity}</span>
          <span className="pill pill-sm pill-glass">{t.days} days</span>
          <span className="pill pill-sm pill-glass">{t.level}</span>
        </div>
      </Link>
      <div className="dest-tour-body">
        <Link href={`/trips/${t.slug}`}>
          <div className="h-s">{t.name}</div>
          <div className="loc">{d.name} · from {fmtPrice(t.price)}</div>
        </Link>
        <div className="dest-tour-actions">
          <Link className="btn btn-line btn-sm" href={`/trips/${t.slug}`}>See tour</Link>
          <Link className="btn btn-lime btn-sm" href={`/trips/${t.slug}#book`}>Book this ride</Link>
        </div>
      </div>
    </article>
  );
};

export const StoryCard = ({ p, excerpt }: { p: Blog; excerpt?: boolean }) => (
  <Link className="story rv" href={`/blog/${p.slug}`}>
    <div className="im"><Img k={p.img} sizes="(max-width: 809px) 100vw, 33vw" /><span className="pill pill-white">{p.cat}</span></div>
    <div className="h-s">{p.title}</div>
    {excerpt && <p>{p.excerpt}</p>}
  </Link>
);

export const GuideCard = ({ g }: { g: Guide }) => {
  const d = dest(g.dest)!;
  return (
    <div className="guide rv">
      <div className="im"><Img k={g.img} sizes="(max-width: 809px) 100vw, 25vw" /><span className="pill pill-sm pill-white">{g.years} years guiding</span></div>
      <b>{g.name}</b>
      <div className="role">{g.role} · {d.name}</div>
      <p>{g.bio}</p>
    </div>
  );
};

export const Who = ({ r }: { r: Review }) => (
  <div className="who">
    <span className="av"><Img k={r.img} sizes="40px" /></span>
    <div><b>{r.who}</b><span>{r.city} · {r.trip}</span></div>
  </div>
);

export const Thrill = ({ n }: { n: number }) => (
  <span className="thrill">Thrill <i>{[1, 2, 3, 4, 5].map((i) => <b key={i} className={i <= n ? 'lit' : ''} />)}</i></span>
);

/* Full-bleed hero used by trips, trip, post and destination pages. */
export const PageHero = ({ k, src, alt = '', children, style }: { k?: string; src?: string; alt?: string; children: ReactNode; style?: CSSProperties }) => (
  <section className="phero" style={style}>
    <div className="bg">
      {src ? <img className="cover" src={src} alt={alt} fetchPriority="high" decoding="async" /> : k ? <Img k={k} priority sizes="100vw" quality={68} alt={alt} /> : null}
    </div>
    <div className="wrap">{children}</div>
  </section>
);
