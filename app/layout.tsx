import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ChromeRuntime } from '@/components/tracking/ChromeRuntime';
import { GtmBootstrap, GtmLoader, GtmNoScript } from '@/components/tracking/GoogleTagManager';
import { WhatsAppButton } from '@/components/tracking/WhatsAppButton';
import { bingVerification, isProduction, SITE_URL } from '@/lib/env';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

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
  themeColor: '#ff7e00',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <GtmBootstrap />
      </head>
      <body>
        <GtmNoScript />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppButton message="Quero saber mais sobre o Sisloc" />
        <ChromeRuntime />
        <GtmLoader />
        <Script src={RD_COOKIE_LOADER} strategy="afterInteractive" />
      </body>
    </html>
  );
}
