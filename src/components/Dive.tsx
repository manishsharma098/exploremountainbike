'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useMemo } from 'react';
import { gsap, ScrollTrigger, useGSAP, onLoaderDone } from '@/lib/gsap';
import { LIVE_TOURS, displayTitle, liveMoney } from '@/lib/liveTours';
import { heroSrc } from '@/lib/heroStart';
import { Arrow } from './ui';

const PICKS = LIVE_TOURS.slice(0, 3);

/* Dive layers — high alpine start → forest trail (from /public/images). */
const DIVE_TOP = 'dz2vmf907cjewzkgzxnx';
const DIVE_UNDER = 'scviyrgei5csln0w0dya';

// seeded random so server and client render the same lines/bubbles
const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

/* Experiences hero: scroll leaps off the cliff and dives underwater. */
export default function Dive() {
  const ref = useRef<HTMLElement>(null);
  const { lines, bubbles } = useMemo(() => {
    const r = rng(7);
    const lines = Array.from({ length: 70 }, () => {
      const a = r() * Math.PI * 2, r1 = 14 + r() * 18, r2 = r1 + 12 + r() * 30;
      return { x1: Math.cos(a) * r1, y1: Math.sin(a) * r1, x2: Math.cos(a) * r2, y2: Math.sin(a) * r2, o: 0.25 + r() * 0.5, w: 0.1 + r() * 0.35 };
    });
    const bubbles = Array.from({ length: 22 }, () => ({ s: 6 + r() * 22, l: r() * 100, t: 100 + r() * 40, d: 6 + r() * 8, dl: r() * 10 }));
    return { lines, bubbles };
  }, []);

  useGSAP(() => {
    const root = ref.current;
    if (!root) return;
    gsap.set('.dive-copy', { y: 40 });
    const tl = gsap.timeline({ defaults: { ease: 'none' } })
      .to('.dive-cta', { opacity: 0, duration: 0.1 }, 0)
      .to('.dive-title', { scale: 3.2, opacity: 0, filter: 'blur(10px)', duration: 0.5 }, 0)
      .to('.dive-top img', { scale: 2.6, duration: 1 }, 0)
      .to('.speed', { opacity: 1, scale: 1.6, duration: 0.5 }, 0.2)
      .to('.dive-top', { opacity: 0, duration: 0.25 }, 0.75)
      .fromTo('.dive-under', { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.75)
      .fromTo('.dive-under img', { scale: 1.6 }, { scale: 1, duration: 1.1 }, 0.75)
      .to('.speed', { opacity: 0, duration: 0.3 }, 0.9)
      .to('.bubbles', { opacity: 1, duration: 0.3 }, 0.95)
      .to('.dive-copy', { opacity: 1, y: 0, duration: 0.3 }, 1.4)
      .fromTo('.dive-cards', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 1.5)
      .to({}, { duration: 0.3 });
    ScrollTrigger.create({ trigger: root, start: 'top top', end: 'bottom bottom', scrub: 1, animation: tl });
    return onLoaderDone(() => gsap.from('.dive-title', { yPercent: 30, opacity: 0, scale: 0.9, duration: 1.4, ease: 'expo.out' }));
  }, { scope: ref });

  return (
    <section className="dive" ref={ref}>
      <div className="dive-pin">
        <div className="dive-layer dive-under" style={{ opacity: 0 }}>
          <Image src={heroSrc(DIVE_UNDER)} alt="Riders descending a dusty alpine trail into the valley" fill sizes="100vw" quality={68} priority className="cover" />
        </div>
        <div className="bubbles">
          {bubbles.map((b, i) => <span key={i} style={{ left: `${b.l}%`, top: `${b.t}%`, width: b.s, height: b.s, animationDuration: `${b.d}s`, animationDelay: `-${b.dl}s` }} />)}
        </div>
        <div className="dive-layer dive-top">
          <Image src={heroSrc(DIVE_TOP)} alt="Mountain biker on a high alpine ridge" fill sizes="100vw" quality={68} priority className="cover" />
        </div>
        <svg className="speed" viewBox="-50 -50 100 100" preserveAspectRatio="xMidYMid slice">
          {lines.map((l, i) => <line key={i} x1={l.x1.toFixed(1)} y1={l.y1.toFixed(1)} x2={l.x2.toFixed(1)} y2={l.y2.toFixed(1)} stroke={`rgba(255,255,255,${l.o.toFixed(2)})`} strokeWidth={l.w.toFixed(2)} />)}
        </svg>
        <h1 className="dive-title">Drop in.</h1>
        <div className="dive-cta"><i>↓</i>Scroll the descent</div>
        <div className="dive-copy">
          <h2 className="h-xl">The trail opens.</h2>
          <p>High singletrack, gravel lanes and road cols in the Alps and the Dolomites. Trips that start where the tarmac thins out.</p>
          <Link className="btn btn-lime btn-sm" href="/trips">Find your next ride <Arrow /></Link>
        </div>
        <div className="dive-cards">
          {PICKS.map((t) => (
            <Link className="mini" href={`/trips/${t.slug}`} key={t.slug}>
              <div className="im">{t.image ? <img className="cover" src={t.image} alt="" /> : null}</div>
              <div className="tx">
                <b>{displayTitle(t.title)}</b>
                <div className="pills">
                  {t.duration ? <span className="pill pill-glass">{t.duration}</span> : null}
                  {t.price != null ? <span className="pill pill-lime">from {liveMoney(t)}</span> : null}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
