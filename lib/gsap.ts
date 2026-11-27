'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger, Draggable, useGSAP);

/* The preloader fires this once; intro animations wait for it. */
export const onLoaderDone = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  if (window.__loaderDone) { cb(); return () => {}; }
  window.addEventListener('loader:done', cb, { once: true });
  return () => window.removeEventListener('loader:done', cb);
};

export const isMobile = () => typeof window !== 'undefined' && window.innerWidth < 810;
export const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, ScrollTrigger, Draggable, useGSAP };
