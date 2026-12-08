import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import dynamic from 'next/dynamic';
import localFont from 'next/font/local';
import './globals.css';
import Analytics from '@/components/Analytics';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE_NAME, SITE_URL } from '@/lib/seo';
import { SITE } from '@/lib/data';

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

const description = 'Book mountain bike tours, gravel rides, road cycling and bikepacking holidays. Live prices, small groups, and guides who know the trails.';

export const metadata: Metadata = {
  title: {
    default: 'Mountain Bike Tours & Cycling Holidays | Explore Mountain Bike',
    template: '%s | Explore Mountain Bike',
  },
  description,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    url: '/',
    title: 'Mountain Bike Tours & Cycling Holidays | Explore Mountain Bike',
    description,
    images: [{ url: '/og.png', width: 1200, height: 400, alt: 'Explore Mountain Bike' }],
  },
  twitter: { card: 'summary_large_image' },
  verification: {
    google: '22tHshzgPGqVbSw3pY938HPOjktj40XGx_R9-Y-EVP0',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: SITE.email,
    },
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      description,
    },
  ],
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
