'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { LIVE_TOURS, displayTitle, liveMoney, livePlace } from '@/lib/liveTours';

/* Sticky cards: each one scales back and darkens as the next slides over it. */
export default function TripStack() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
    cards.forEach((c, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const st = { trigger: next, start: 'top bottom', end: 'top 88px', scrub: true };
      gsap.to(c, { scale: 0.9, ease: 'none', scrollTrigger: st });
      gsap.to(c.querySelector('.shade'), { opacity: 0.55, ease: 'none', scrollTrigger: { ...st } });
    });
  }, { scope: ref });

  const tours = LIVE_TOURS.slice(0, 5);

  return (
    <div className="stack" ref={ref}>
      {tours.map((t) => (
        <Link className="stack-card" key={t.slug} href={`/trips/${t.slug}`}>
          {t.image ? <img src={t.image} alt="" /> : null}
          <h3 className="h-l">{displayTitle(t.title)}</h3>
          <p>{livePlace(t)}{t.duration ? ` · ${t.duration}` : ''}</p>
          <div className="pills">
            {t.duration ? <span className="pill pill-lime">{t.duration}</span> : null}
            {t.rating != null ? <span className="pill pill-glass">{t.rating.toFixed(1)}</span> : null}
            {t.price != null ? <span className="pill pill-glass">from {liveMoney(t)}</span> : null}
          </div>
          <div className="shade" />
        </Link>
      ))}
    </div>
  );
}
