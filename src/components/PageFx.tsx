'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { isLab } from '@/lib/lab';

const EASE = [0.22, 1, 0.36, 1] as const;

const show = (el: HTMLElement) => {
  el.style.opacity = '1';
  el.style.transform = 'none';
};

/* Shared entrance, scroll reveals and card hover. Pinned scenes keep their own motion. */
export default function PageFx() {
  const pathname = usePathname();

  useEffect(() => {
    if (isLab()) return;

    let cancelled = false;
    const stops: Array<(() => void) | void> = [];

    (async () => {
      const { animate, hover, inView, stagger } = await import('motion');
      if (cancelled) return;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
        const words = el.querySelectorAll<HTMLElement>('.split-line > span');
        if (!words.length) return;
        if (reduce) {
          words.forEach((w) => { w.style.transform = 'none'; });
          return;
        }
        const play = () => animate(words, { y: ['110%', '0%'] }, { duration: 0.8, ease: EASE, delay: stagger(0.04) });
        words.forEach((w) => { w.style.transform = 'translateY(110%)'; });
        stops.push(inView(el, () => { play(); }, { margin: '0px 0px -8% 0px', amount: 0.2 }));
      });

      document.querySelectorAll<HTMLElement>('.rv').forEach((el) => {
        if (el.closest('.stack, .fly, .trail, .dive')) return;
        if (reduce) { show(el); return; }
        stops.push(inView(el, () => {
          animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.75, ease: EASE });
        }, { margin: '0px 0px -6% 0px', amount: 0.15 }));
      });

      document.querySelectorAll<HTMLElement>('.tcard .im img, .story .im img, .dcard .im img, .guide .im img, .featured .im img').forEach((img) => {
        if (reduce) return;
        stops.push(inView(img, () => {
          animate(img, { opacity: [0, 1], scale: [1.06, 1] }, { duration: 0.9, ease: EASE });
        }, { margin: '0px 0px -4% 0px' }));
      });

      if (!reduce) {
        ['.tcard', '.dcard', '.story', '.guide', '.rule', '.review', '.btn', '.fly-btn'].forEach((sel) => {
          stops.push(hover(sel, (element) => {
            animate(element, { y: sel === '.rule' || sel === '.review' ? -6 : -3 }, { duration: 0.35, ease: EASE });
            return () => animate(element, { y: 0 }, { duration: 0.4, ease: EASE });
          }));
        });
      }
    })();

    return () => {
      cancelled = true;
      stops.forEach((stop) => stop?.());
    };
  }, [pathname]);

  return null;
}
