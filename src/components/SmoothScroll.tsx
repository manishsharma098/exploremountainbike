'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, reduceMotion } from '@/lib/gsap';

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (reduceMotion()) return;
    // Start Lenis only after the loader — avoids a second RAF loop during LCP/TBT window.
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    let idle = 0;
    const start = () => {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idle = window.requestIdleCallback(start, { timeout: 900 });
      } else {
        idle = window.setTimeout(start, 200) as unknown as number;
      }
    };
    if (window.__loaderDone) schedule();
    else window.addEventListener('loader:done', schedule, { once: true });
    const safety = window.setTimeout(schedule, 2500);
    return () => {
      window.removeEventListener('loader:done', schedule);
      window.clearTimeout(safety);
      if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = null;
    };
  }, []);

  // new page: jump to top and re-measure triggers
  useEffect(() => {
    window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    document.documentElement.classList.remove('menu-open');
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}

export const goTo = (target: number | HTMLElement) => {
  if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.6 });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
  else target.scrollIntoView({ behavior: 'smooth' });
};
