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
          {/* WhatsApp flotante */}
          <a
            href="https://wa.me/56990457931"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar por WhatsApp"
            className="boton-whatsapp fixed bottom-3 right-3 md:bottom-6 md:right-6 z-50 w-11 h-11 md:w-14 md:h-14 rounded-none bg-transparent border border-[#25D366] text-[#25D366] flex items-center justify-center shadow-[3px_3px_0px_#25D366] hover:shadow-[4px_4px_0px_#25D366] hover:drop-shadow-[0_0_12px_rgba(37,211,102,0.5)] active:shadow-[1px_1px_0px_#25D366] active:translate-x-px active:translate-y-px transition-all duration-200"
          >
            <svg className="w-6 h-6 md:w-7 md:h-7 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          </a>
          <ChatWidget />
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
