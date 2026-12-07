import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import localFont from 'next/font/local';
import './globals.css';
import Analytics from '@/components/Analytics';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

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
  preload: false, // display font is enough for LCP; body can swap in
});

export const metadata: Metadata = {
  title: { default: 'Explore — Mountain biking and cycling adventures', template: '%s — Explore' },
  description: 'Mountain biking, road cycling, gravel and bikepacking adventures. Trails, tours and holidays from Explore Mountain Bike.',
  metadataBase: new URL('https://exploremountainbike.com'),
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    images: [{ url: '/og.png', width: 1200, height: 400 }],
  },
  verification: {
    google: '22tHshzgPGqVbSw3pY938HPOjktj40XGx_R9-Y-EVP0',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            // No intro loader — mark ready immediately so hero / scroll / FX boot without waiting.
            __html: `document.documentElement.classList.add("js","loader-seen");window.__loaderDone=true;`,
          }}
        />
        <Analytics />
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
        <PageFx />
      </body>
    </html>
  );
}
