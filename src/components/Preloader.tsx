'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, reduceMotion } from '@/lib/gsap';
import { SITE } from '@/lib/data';
import { HERO_PHOTOS, heroSrc, loaderSrc, pickHeroStart, setHeroStart, type HeroPhoto } from '@/lib/heroStart';
import { Mark } from './ui';

const finish = () => {
  window.__loaderDone = true;
  window.dispatchEvent(new Event('loader:done'));
};

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const endRef = useRef<HeroPhoto>(HERO_PHOTOS[0]);

  const [endPhoto] = useState(() => {
    const end = pickHeroStart();
    endRef.current = end;
    setHeroStart(end);
    return end;
  });

  const [sequence] = useState(() => {
    const others = HERO_PHOTOS.filter((p) => p !== endPhoto).sort(() => Math.random() - 0.5);
    return [...others, endPhoto];
  });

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
    }, 180);

    const o = { v: 0 };
    let shown = 0;

    gsap.timeline({
      onComplete: () => {
        document.body.classList.remove('loading');
        window.__lenis?.start();
        setGone(true);
      },
    })
      .from('.loader-stage', { scale: 0.72, opacity: 0, duration: 0.4, ease: 'expo.out' })
      .from('.loader-count', { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0)
      .to(o, {
        v: 100,
        duration: 1.15,
        ease: 'none',
        onUpdate: () => {
          const n = Math.min(100, Math.floor(o.v));
          if (n > shown) {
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
      }, 0.04)
      .to('.loader-count, .loader-bar, .loader-top', { opacity: 0, duration: 0.22 })
      .add(() => { show(last); setHeroStart(end); })
      .to('.loader-stage', { width: innerWidth, height: innerHeight, borderRadius: 0, duration: 0.6, ease: 'expo.inOut' }, '<')
      .add(() => { show(last); setHeroStart(end); finish(); }, '-=0.28')
      .to(L, { opacity: 0, duration: 0.28 });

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
        {sequence.map((photo, i) => {
          const isLast = i === sequence.length - 1;
          return (
            <img
              key={`${photo}-${i}`}
              src={isLast ? heroSrc(photo) : loaderSrc(photo)}
              alt=""
              data-photo={photo}
              width={isLast ? 1600 : 300}
              height={isLast ? 1066 : 400}
              decoding="async"
              fetchPriority={isLast || i === 0 ? 'high' : 'low'}
              className={i ? '' : 'on'}
            />
          );
        })}
      </div>
      <div className="loader-count" aria-hidden="true"><span>0</span><sup>%</sup></div>
      <div className="loader-bar"><i /></div>
    </div>
  );
}
