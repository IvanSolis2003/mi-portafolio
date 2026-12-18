// src/app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import Script from 'next/script';
import ScrollProgress from 'src/components/ScrollProgress';
import ChatWidget from 'src/components/chatbot/ChatWidget';
import PantallaVidrio from 'src/components/vidrio/PantallaVidrio';
import { SCRIPT_ACTIVACION } from 'src/lib/vidrio/activacion';

export const metadata: Metadata = {
  metadataBase: new URL('https://dev.iasmtech.com'),
  title: 'Iván Solís | Desarrollador Full Stack',
  description: 'Iván Solís — Desarrollador Full Stack en Hazlo Ágil. Especializado en TypeScript, Node.js, Next.js, React, GraphQL y AWS. Desarrollo de aplicaciones web escalables y modernas.',
  keywords: ['Desarrollador Full Stack', 'Full Stack Developer', 'Analista Programador', 'TypeScript', 'Node.js', 'Next.js', 'React', 'GraphQL', 'AWS', 'Portafolio', 'Iván Solís', 'Talca', 'Chile'],
  authors: [{ name: 'Iván Solís' }],
  openGraph: {
    title: 'Iván Solís | Desarrollador Full Stack',
    description: 'Desarrollador Full Stack — Aplicaciones web escalables con TypeScript, Node.js, Next.js, React, GraphQL y AWS.',
    url: 'https://dev.iasmtech.com',
    siteName: 'Iván Solís - Portafolio',
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Iván Solís | Desarrollador Full Stack',
    description: 'Desarrollador Full Stack especializado en TypeScript, Node.js, Next.js, React, GraphQL y AWS.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

const personaJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Iván Solís',
  jobTitle: 'Desarrollador de Software Full Stack',
  url: 'https://dev.iasmtech.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Talca',
    addressRegion: 'Región del Maule',
    addressCountry: 'CL',
  },
  sameAs: [
    'https://github.com/IvanSolis2003',
    'https://www.linkedin.com/in/iván-solís-m',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personaJsonLd) }}
        />
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ACTIVACION }} />
        <PantallaVidrio />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ScrollProgress />
          {children}
          <div role="region" aria-label="Contacto rápido">
            <ChatWidget />
          </div>
        </ThemeProvider>
        <Script
          src="https://iasm-pulse.vercel.app/track.js"
          data-site="dev.iasmtech.com"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
