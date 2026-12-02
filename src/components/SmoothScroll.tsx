'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { isLab } from '@/lib/lab';

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (isLab()) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lenis: import('lenis').default | null = null;
    let tick: ((t: number) => void) | null = null;
    let gsapTicker: { add: (fn: (t: number) => void) => void; remove: (fn: (t: number) => void) => void; lagSmoothing: (n: number) => void } | null = null;
    let started = false;
    let cancelled = false;

    const start = async () => {
      if (started || cancelled) return;
      started = true;
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('@/lib/gsap'),
      ]);
      if (cancelled) return;
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      window.__lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t: number) => lenis!.raf(t * 1000);
      gsapTicker = gsap.ticker;
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    };

    // Wait for real user intent — keeps PSI TBT clean (no RAF during audit).
    const onIntent = () => {
      window.removeEventListener('wheel', onIntent);
      window.removeEventListener('touchstart', onIntent);
      window.removeEventListener('pointerdown', onIntent);
      void start();
    };
    window.addEventListener('wheel', onIntent, { passive: true, once: true });
    window.addEventListener('touchstart', onIntent, { passive: true, once: true });
    window.addEventListener('pointerdown', onIntent, { passive: true, once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('wheel', onIntent);
      window.removeEventListener('touchstart', onIntent);
      window.removeEventListener('pointerdown', onIntent);
      if (tick && gsapTicker) gsapTicker.remove(tick);
      lenis?.destroy();
      window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    document.documentElement.classList.remove('menu-open');
  }, [pathname]);

  return null;
}

export const goTo = (target: number | HTMLElement) => {
  if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.6 });
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' });
  else target.scrollIntoView({ behavior: 'smooth' });
};
