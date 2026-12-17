import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { site, socials } from '@/content/site';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import { PageTransition } from '@/components/providers/PageTransition';
import { Cursor } from '@/components/providers/Cursor';
import { Nav } from '@/components/site/Nav';
import { CommandPalette } from '@/components/site/CommandPalette';
import './globals.css';

const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument-sans', axes: ['wdth'], display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument-serif', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: founder, engineer, researcher`, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  keywords: ['Utkarsh Singh', 'IIIT Nagpur', 'software engineer', 'Nyayika', 'AasPaas', 'NagarVaani', 'legal tech', 'hyperlocal commerce', 'civic tech', 'portfolio'],
  openGraph: {
    type: 'website',
    url: site.url,
    siteName: site.name,
    title: `${site.name}: I build systems that solve real problems`,
    description: site.description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: `${site.name}: I build systems that solve real problems.` }],
  },
  twitter: { card: 'summary_large_image', title: `${site.name}: I build systems that solve real problems`, description: site.description, images: ['/og.png'] },
  icons: { icon: '/icon.svg' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
  width: 'device-width',
  initialScale: 1,
};

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: site.url,
  jobTitle: 'Software engineer and product builder',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Information Technology, Nagpur' },
  sameAs: socials.map((s) => s.url).filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="default" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <SmoothScroll>
          <PageTransition>
            <Nav />
            <main id="main">{children}</main>
            <Cursor />
          </PageTransition>
        </SmoothScroll>
        <CommandPalette />
      </body>
    </html>
  );
}
