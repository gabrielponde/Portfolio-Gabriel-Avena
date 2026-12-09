import './globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { headline, site, summary } from '../data/content';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = 'Gabriel Avena — Desenvolvedor Full Stack';
const description = headline.pt;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: '/' },
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'AVENA {CODE}',
    locale: 'pt_BR',
    title,
    description: summary.pt,
    images: [{ url: '/images/avena-banner.png', width: 1200, height: 630, alt: 'Gabriel Avena — Desenvolvedor Full Stack' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/avena-banner.png'],
  },
  verification: {
    google: '73wdnYkdqQZl46BmV50CR8ijT5iyo4WCB0t0RMUbj4o',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
