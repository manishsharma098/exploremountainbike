import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import localFont from 'next/font/local';
import Script from 'next/script';
import './globals.css';
import Analytics, { PageViewTracker } from '@/components/Analytics';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { GA_MEASUREMENT_ID, GTM_ID } from '@/lib/analytics';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/seo';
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

const description = SITE_DESCRIPTION;

export const metadata: Metadata = {
  title: {
    default: 'Mountain Bike Tours & Cycling Holidays | Explore Mountain Bike',
    template: '%s | Explore Mountain Bike',
  },
  description,
  metadataBase: new URL(SITE_URL),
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
      '@type': ['Organization', 'TravelAgency'],
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      email: SITE.email,
      description,
      areaServed: 'The Alps and the Dolomites',
      contactPoint: {
        '@type': 'ContactPoint',
        email: SITE.email,
        contactType: 'customer support',
        availableLanguage: 'English',
      },
    },
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      description,
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        <Script id="gtm" strategy="afterInteractive">{`
          window.dataLayer=window.dataLayer||[];
          window.dataLayer.push({ga_measurement_id:${JSON.stringify(GA_MEASUREMENT_ID)}});
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer',${JSON.stringify(GTM_ID)});
        `}</Script>
        <script
          dangerouslySetInnerHTML={{
            // No intro loader — mark ready immediately so hero / scroll / FX boot without waiting.
            __html: `document.documentElement.classList.add("js","loader-seen");window.__loaderDone=true;`,
          }}
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
        <Suspense fallback={null}>
          <PageViewTracker />
        </Suspense>
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
        <PageFx />
      </body>
    </html>
  );
}
