'use client';
import { useRef, useState } from 'react';
import { gsap, useGSAP, reduceMotion } from '@/lib/gsap';
import { SITE, IMG } from '@/lib/data';
import { Mark } from './ui';

const POOL = ['hero-zermatt', 'hero-valley', 'hero-lakes', 't-matterhorn', 't-jungfrau', 'a-mtb', 'gal-matterhorn'];

const finish = () => {
  window.__loaderDone = true;
  window.dispatchEvent(new Event('loader:done'));
};

/* Runs once per full page load (it lives in the root layout, so client-side navigation skips it). */
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(() => {
    if (reduceMotion()) { setGone(true); finish(); return; }
    document.body.classList.add('loading');
    window.__lenis?.stop();
    const L = ref.current;
    if (!L) return;
    const ims = L.querySelectorAll('.loader-stage img'), num = L.querySelector('.loader-count span'), bar = L.querySelector<HTMLElement>('.loader-bar i');
    let k = 0;
    const cyc = setInterval(() => { ims[k].classList.remove('on'); k = (k + 1) % ims.length; ims[k].classList.add('on'); }, 240);
    const o = { v: 0 };
    gsap.timeline({ onComplete: () => { document.body.classList.remove('loading'); window.__lenis?.start(); setGone(true); } })
      .from('.loader-stage', { scale: 0.6, opacity: 0, duration: 0.8, ease: 'expo.out' })
      .from('.loader-count', { yPercent: 60, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0)
      .to(o, { v: 100, duration: 2.2, ease: 'power2.inOut', onUpdate: () => { if (num) num.textContent = String(Math.round(o.v)); if (bar) bar.style.width = o.v + '%'; } }, 0.1)
      .add(() => clearInterval(cyc))
      .to('.loader-count, .loader-bar, .loader-top', { opacity: 0, duration: 0.4 })
      .to('.loader-stage', { width: innerWidth, height: innerHeight, borderRadius: 0, duration: 1.1, ease: 'expo.inOut' }, '<')
      .add(finish, '-=0.45')
      .to(L, { opacity: 0, duration: 0.5 });
    return () => clearInterval(cyc);
  }, { scope: ref });

  if (gone) return null;
  return (
    <div className="loader" ref={ref}>
      <div className="loader-top"><span className="logo"><Mark />{SITE.brand}</span><span className="loader-tag">{SITE.tagline}</span></div>
      {/* plain <img> so frames swap instantly without lazy loading */}
      <div className="loader-stage">{POOL.map((k, i) => <img key={k} src={IMG(k)} alt="" className={i ? '' : 'on'} />)}</div>
      <div className="loader-count"><span>0</span><sup>%</sup></div>
      <div className="loader-bar"><i /></div>
    </div>
  );
}
