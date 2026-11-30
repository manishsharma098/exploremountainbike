import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';

const SmoothScroll = dynamic(() => import('@/components/SmoothScroll'), { ssr: false });
const PageFx = dynamic(() => import('@/components/PageFx'), { ssr: false });

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const body = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Explore — Mountain biking and cycling adventures', template: '%s — Explore' },
  description: 'Mountain biking, road cycling, gravel and bikepacking adventures. Trails, tours and holidays from Explore Mountain Bike.',
  metadataBase: new URL('https://exploremountainbike.com'),
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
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
