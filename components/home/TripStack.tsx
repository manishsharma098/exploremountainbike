'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { TRIPS, fmtPrice } from '@/lib/data';
import { Img } from '../ui';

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

  return (
    <div className="stack" ref={ref}>
      {TRIPS.slice(0, 5).map((t) => (
        <Link className="stack-card" key={t.slug} href={`/trips/${t.slug}`}>
          <Img k={t.img} sizes="(max-width: 1400px) 100vw, 1320px" />
          <h3 className="h-l">{t.name}</h3>
          <p>{t.blurb}</p>
          <div className="pills">
            <span className="pill pill-lime">{t.activity}</span>
            <span className="pill pill-glass">{t.days} days</span>
            <span className="pill pill-glass">{t.level}</span>
            <span className="pill pill-glass">from {fmtPrice(t.price)}</span>
          </div>
          <div className="shade" />
        </Link>
      ))}
    </div>
  );
}
