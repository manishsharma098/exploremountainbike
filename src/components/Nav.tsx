'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE, LINKS } from '@/lib/data';
import { Arrow, Mark } from './ui';

export default function Nav() {
  const pathname = usePathname();

  const toggle = () => document.documentElement.classList.toggle('menu-open');

  return (
    <>
      <header className="nav">
        <Link className="logo" href="/" aria-label={SITE.brand}><Mark /></Link>
        <nav className="nav-links">
          {LINKS.map(([h, l]) => <Link key={h} href={h} className={pathname.startsWith(h) ? 'active' : ''}>{l}</Link>)}
          <Link className="btn btn-lime" href="/contact">Plan a ride <Arrow /></Link>
        </nav>
        <button className="burger" aria-label="Menu" onClick={toggle}><span /></button>
      </header>
      <div className="mobile-menu">
        {LINKS.map(([h, l]) => <Link key={h} href={h}>{l}</Link>)}
        <Link className="btn btn-lime" href="/contact">Plan a ride <Arrow /></Link>
      </div>
    </>
  );
}
