import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import { IsaBar } from '@/components/layout/IsaBar';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ChromeRuntime } from '@/components/tracking/ChromeRuntime';
import { GtmBootstrap, GtmLoader, GtmNoScript } from '@/components/tracking/GoogleTagManager';
import { WhatsAppButton } from '@/components/tracking/WhatsAppButton';
import { DEFAULT_WHATSAPP_MESSAGE } from '@/content/company';
import { bingVerification, isProduction, SITE_URL } from '@/lib/env';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
});
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-mono',
});

const RD_COOKIE_LOADER =
  'https://d335luupugsy2.cloudfront.net/js/loader-scripts/6d4182f2-2b03-4114-9b05-a450d6903c05-loader.js';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: isProduction ? undefined : { index: false, follow: false },
  verification: {
    google: '4mw1l4ZyspMk-IcrzIl6X4Umksom7mEUZqsHhhNVJmE',
    ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icons/android-chrome-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f26b1d',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${mono.variable}`}>
      <head>
        <GtmBootstrap />
      </head>
      <body>
        <GtmNoScript />
        <ScrollProgress />
        <IsaBar />
        <SiteHeader />
        <main id="top">{children}</main>
        <SiteFooter />
        <WhatsAppButton message={DEFAULT_WHATSAPP_MESSAGE} />
        <ChromeRuntime />
        <GtmLoader />
        <Script src={RD_COOKIE_LOADER} strategy="afterInteractive" />
      </body>
    </html>
  );
}
