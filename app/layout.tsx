import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import SmoothScroll from '@/components/SmoothScroll';
import PageFx from '@/components/PageFx';

export const metadata: Metadata = {
  title: { default: 'Explore — Mountain biking and cycling adventures', template: '%s — Explore' },
  description: 'Mountain biking, road cycling, gravel and bikepacking adventures. Trails, tours and holidays from Explore Mountain Bike.',
  metadataBase: new URL('https://exploremountainbike.com'),
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Hanken+Grotesk:wght@400;500;600&display=swap" />
      </head>
      <body>
        <SmoothScroll />
        <Preloader />
        <Nav />
        <main>{children}</main>
        <Footer />
        <PageFx />
      </body>
    </html>
  );
}
