// src/app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Iván Solís | Analista Programador & Full Stack Developer',
  description: 'Portafolio profesional de Iván Solís — Analista Programador especializado en Node.js, Laravel, Next.js y React. Desarrollo de aplicaciones web escalables y modernas.',
  keywords: ['Analista Programador', 'Full Stack Developer', 'Node.js', 'Laravel', 'Next.js', 'React', 'Portafolio', 'Iván Solís', 'Talca', 'Chile'],
  authors: [{ name: 'Iván Solís' }],
  openGraph: {
    title: 'Iván Solís | Analista Programador & Full Stack Developer',
    description: 'Portafolio profesional — Desarrollo de aplicaciones web escalables con Node.js, Laravel, Next.js y React.',
    url: 'https://mi-portafolio-ivansolis.vercel.app',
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
    <html lang="es">
      <body className="bg-slate-50 text-slate-900">{children}</body>
    </html>
  )
}