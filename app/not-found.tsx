import Link from 'next/link';
import { Img } from '@/components/ui';

export const metadata = { title: 'Off the route' };

export default function NotFound() {
  return (
    <section className="nf">
      <div className="bg"><Img k="lost" priority alt="Fog over a green mountain ridge" /></div>
      <div className="in wrap">
        <span className="pill pill-sm pill-lime">Error 404</span>
        <h1 className="h-xl">Off the route.</h1>
        <p>This page does not connect. Let us get you back to the ride.</p>
        <div className="btns">
          <Link className="btn btn-lime btn-sm" href="/">Back to the rides</Link>
          <Link className="btn btn-glass btn-sm" href="/trips">Browse trips</Link>
        </div>
      </div>
    </section>
  );
}
