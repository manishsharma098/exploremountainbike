'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, reduceMotion } from '@/lib/gsap';
import { SITE } from '@/lib/data';
import { HERO_PHOTOS, loaderSrc, pickHeroStart, setHeroStart, type HeroPhoto } from '@/lib/heroStart';
import { Mark } from './ui';

const finish = () => {
  window.__loaderDone = true;
  window.dispatchEvent(new Event('loader:done'));
};

/** Stable order for SSR + hydration (no Math.random during render). */
const sequenceFor = (end: HeroPhoto) => {
  const others = HERO_PHOTOS.filter((p) => p !== end);
  return [...others, end];
};

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const endRef = useRef<HeroPhoto>(HERO_PHOTOS[0]);

  // Pick once on the client after mount would flash; instead pick in useState but
  // only randomize on the client via a layout-stable default for the first paint.
  const [endPhoto] = useState<HeroPhoto>(() => {
    if (typeof window === 'undefined') return HERO_PHOTOS[0];
    const end = pickHeroStart();
    endRef.current = end;
    setHeroStart(end);
    return end;
  });

  const [sequence] = useState(() => sequenceFor(endPhoto));

  useGSAP(() => {
    const end = endRef.current;
    setHeroStart(end);

    if (reduceMotion()) {
      finish();
      setGone(true);
      return;
    }

    document.body.classList.add('loading');
    window.__lenis?.stop();
    const L = ref.current;
    if (!L) return;

    const ims = L.querySelectorAll<HTMLImageElement>('.loader-stage img');
    const num = L.querySelector('.loader-count span');
    const bar = L.querySelector<HTMLElement>('.loader-bar i');
    const last = sequence.length - 1;

    let k = 0;
    const show = (i: number) => {
      ims.forEach((img, j) => img.classList.toggle('on', j === i));
      k = i;
    };
    show(0);

    const cyc = setInterval(() => {
      if (k >= last) {
        clearInterval(cyc);
        show(last);
        return;
      }
      show(k + 1);
    }, 160);

    const o = { v: 0 };
    let shown = 0;

    // Never fade the stage to 0 at t=0 — that blanks the only FCP content under the overlay.
    gsap.timeline({
      onComplete: () => {
        document.body.classList.remove('loading');
        window.__lenis?.start();
        setGone(true);
      },
    })
      .from('.loader-stage', { scale: 0.92, duration: 0.28, ease: 'expo.out' })
      .to(o, {
        v: 100,
        duration: 0.75,
        ease: 'none',
        onUpdate: () => {
          const n = Math.min(100, Math.floor(o.v));
          if (n >= shown + 3 || n === 100) {
            shown = n;
            if (num) num.textContent = String(n);
          }
          if (bar) bar.style.width = `${o.v}%`;
        },
        onComplete: () => {
          if (num) num.textContent = '100';
          if (bar) bar.style.width = '100%';
          clearInterval(cyc);
          show(last);
          setHeroStart(end);
        },
      }, 0)
      .to('.loader-count, .loader-bar, .loader-top', { opacity: 0, duration: 0.16 })
      .add(() => { show(last); setHeroStart(end); })
      .to('.loader-stage', { width: innerWidth, height: innerHeight, borderRadius: 0, duration: 0.42, ease: 'expo.inOut' }, '<')
      .add(() => { show(last); setHeroStart(end); finish(); }, '-=0.2')
      .to(L, { opacity: 0, duration: 0.2 });

    return () => clearInterval(cyc);
  }, { scope: ref, dependencies: [sequence] });

  if (gone) return null;

  return (
    <div className="loader" ref={ref} data-hero-start={endPhoto}>
      <div className="loader-top">
        <span className="logo"><Mark />{SITE.brand}</span>
        <span className="loader-tag">{SITE.tagline}</span>
      </div>
      <div className="loader-stage">
        {sequence.map((photo, i) => (
          <img
            key={photo}
            src={loaderSrc(photo)}
            alt=""
            data-photo={photo}
            width={420}
            height={280}
            decoding="async"
            fetchPriority={i === 0 ? 'high' : 'low'}
            className={i ? '' : 'on'}
          />
        ))}
      </div>
      <div className="loader-count" aria-hidden="true"><span>0</span><sup>%</sup></div>
      <div className="loader-bar"><i /></div>
    </div>
  );
}
