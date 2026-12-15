'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { Img, Mark, Split } from '@/components/ui';

export default function NotFoundView() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.classList.add('is-404');
    const el = ref.current;
    const id = requestAnimationFrame(() => el?.classList.add('nf-in'));
    return () => {
      cancelAnimationFrame(id);
      document.documentElement.classList.remove('is-404');
    };
  }, []);

  return (
    <section className="nf" ref={ref}>
      <div className="bg"><Img k="lost" priority alt="Fog over a green mountain ridge" /></div>
      <div className="in wrap">
        <div className="nf-top">
          <Mark className="nf-logo" />
          <span className="pill pill-sm pill-lime">404</span>
        </div>
        <h1 className="h-xl"><Split text="Off the route." /></h1>
        <p>This page does not connect to any trail we know. Pick a ride and we will get you back on track.</p>
        <div className="btns">
          <Link className="btn btn-lime btn-sm" href="/">Back home</Link>
          <Link className="btn btn-glass btn-sm" href="/trips">Browse trips</Link>
          <Link className="btn btn-glass btn-sm" href="/blog">Guides</Link>
          <Link className="btn btn-glass btn-sm" href="/destinations/dolomites">Dolomites</Link>
        </div>
      </div>
    </section>
  );
}
