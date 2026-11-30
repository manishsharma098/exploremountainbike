import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import localFont from 'next/font/local';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';

const SmoothScroll = dynamic(() => import('@/components/SmoothScroll'), { ssr: false });
const PageFx = dynamic(() => import('@/components/PageFx'), { ssr: false });

/* Self-hosted — avoids Vercel next/font Google loader parse failures (font-stretch CSS). */
const display = localFont({
  src: '../fonts/BricolageGrotesque-latin.woff2',
  weight: '700 800',
  style: 'normal',
  variable: '--font-display',
  display: 'swap',
});

const body = localFont({
  src: '../fonts/HankenGrotesk-latin.woff2',
  weight: '400 600',
  style: 'normal',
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
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");try{if(sessionStorage.getItem("explore:loaderSeen")){document.documentElement.classList.add("loader-seen");window.__loaderDone=true}}catch(e){}`,
          }}
        />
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
