import './globals.css';
import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { experience, seo, site, stack } from '../data/content';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

const title = seo.title;
const description = seo.description;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: '/' },
  keywords: seo.keywords,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'AVENA {CODE}',
    locale: 'pt_BR',
    title,
    description,
    images: [{ url: '/images/avena-banner.png', width: 1200, height: 630, alt: 'Gabriel Avena — Desenvolvedor Full Stack' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/avena-banner.png'],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  verification: {
    google: '73wdnYkdqQZl46BmV50CR8ijT5iyo4WCB0t0RMUbj4o',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.name,
      url: site.url,
      image: `${site.url}/images/avena-banner.png`,
      email: site.email,
      jobTitle: 'Desenvolvedor Full Stack Freelancer',
      description: seo.description,
      address: { '@type': 'PostalAddress', addressLocality: 'Florianópolis', addressRegion: 'SC', addressCountry: 'BR' },
      sameAs: [site.linkedin, site.github, site.instagram],
      knowsAbout: stack.flatMap((g) => g.items),
      worksFor: { '@type': 'Organization', name: experience[0].company, url: experience[0].link?.href },
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${site.url}/#service`,
      name: 'AVENA {CODE}',
      url: site.url,
      image: `${site.url}/images/avena-banner.png`,
      description: seo.description,
      founder: { '@id': `${site.url}/#person` },
      areaServed: [{ '@type': 'Country', name: 'Brasil' }, { '@type': 'City', name: 'Florianópolis' }],
      address: { '@type': 'PostalAddress', addressLocality: 'Florianópolis', addressRegion: 'SC', addressCountry: 'BR' },
      email: site.email,
      sameAs: [site.linkedin, site.github, site.instagram],
      makesOffer: seo.services.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: 'AVENA {CODE}', inLanguage: 'pt-BR', publisher: { '@id': `${site.url}/#person` } },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        {children}
      </body>
    </html>
  );
}
