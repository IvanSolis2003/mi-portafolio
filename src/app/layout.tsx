// src/app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import CustomCursor from 'src/components/CustomCursor';
import ScrollProgress from 'src/components/ScrollProgress';

export const metadata: Metadata = {
  metadataBase: new URL('https://dev.iasmtech.com'),
  title: 'Iván Solís | Analista Programador & Full Stack Developer',
  description: 'Portafolio profesional de Iván Solís — Analista Programador especializado en Node.js, Laravel, Next.js y React. Desarrollo de aplicaciones web escalables y modernas.',
  keywords: ['Analista Programador', 'Full Stack Developer', 'Node.js', 'Laravel', 'Next.js', 'React', 'Portafolio', 'Iván Solís', 'Talca', 'Chile'],
  authors: [{ name: 'Iván Solís' }],
  openGraph: {
    title: 'Iván Solís | Analista Programador & Full Stack Developer',
    description: 'Portafolio profesional — Desarrollo de aplicaciones web escalables con Node.js, Laravel, Next.js y React.',
    url: 'https://dev.iasmtech.com',
    siteName: 'Iván Solís - Portafolio',
    locale: 'es_CL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Iván Solís | Analista Programador',
    description: 'Portafolio profesional — Full Stack Developer especializado en Node.js, Laravel, Next.js y React.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ScrollProgress />
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
