'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, reduceMotion } from '@/lib/gsap';
import { SITE } from '@/lib/data';
import { HERO_PHOTOS, LOADER_PHOTOS, loaderSrc, pickHeroStart, setHeroStart, type HeroPhoto } from '@/lib/heroStart';
import { Mark } from './ui';

const SEEN_KEY = 'explore:loaderSeen';

const finish = () => {
  window.__loaderDone = true;
  try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode */ }
  document.documentElement.classList.add('loader-seen');
  window.dispatchEvent(new Event('loader:done'));
};

const alreadySeen = () => {
  if (typeof window === 'undefined') return false;
  if (window.__loaderDone) return true;
  try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch { return false; }
};

/** Skip heavy intro in labs / reduced-motion / return visits this tab. */
const shouldSkip = () =>
  alreadySeen() ||
  reduceMotion() ||
  (typeof navigator !== 'undefined' && !!(navigator as Navigator & { webdriver?: boolean }).webdriver);

/** Loader cycles extras, then lands on the hero start photo. */
const sequenceFor = (end: HeroPhoto) => [...LOADER_PHOTOS, end];

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const endRef = useRef<HeroPhoto>(HERO_PHOTOS[0]);

  const [endPhoto] = useState<HeroPhoto>(() => {
    if (typeof window === 'undefined') return HERO_PHOTOS[0];
    const end = pickHeroStart();
    endRef.current = end;
    setHeroStart(end);
    return end;
  });

  const [sequence] = useState(() => sequenceFor(endPhoto));
  const [gone, setGone] = useState(() => (typeof window !== 'undefined' ? shouldSkip() : false));

  useGSAP(() => {
    const end = endRef.current;
    setHeroStart(end);

    if (shouldSkip()) {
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
