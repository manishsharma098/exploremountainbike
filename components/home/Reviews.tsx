'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { REVIEWS } from '@/lib/data';
import { Who } from '../ui';

/* Endless review strip: slows on hover, speeds up with scroll velocity. */
export default function Reviews() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const m = ref.current;
    if (!m) return;
    const tw = gsap.to(m, { xPercent: -50, duration: 60, ease: 'none', repeat: -1 });
    const slow = () => gsap.to(tw, { timeScale: 0.15, duration: 0.6 });
    const fast = () => gsap.to(tw, { timeScale: 1, duration: 0.6 });
    m.addEventListener('pointerenter', slow);
    m.addEventListener('pointerleave', fast);
    ScrollTrigger.create({ trigger: m, onUpdate: (s) => {
      gsap.to(tw, { timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 400, 4), duration: 0.2, overwrite: true, onComplete: () => { fast(); } });
    } });
    return () => { m.removeEventListener('pointerenter', slow); m.removeEventListener('pointerleave', fast); };
  }, { scope: ref });

  return (
    <div className="marquee" ref={ref}>
      {[...REVIEWS, ...REVIEWS].map((r, i) => (
        <div className="review" key={i}>
          <div className="q">“</div>
          <p>{r.text}</p>
          <Who r={r} />
        </div>
      ))}
    </div>
  );
}
