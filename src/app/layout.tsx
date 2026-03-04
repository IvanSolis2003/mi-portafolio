// src/app/layout.tsx
import './globals.css'; 

export const metadata = {
  title: 'Iván Solís | Analista Programador',
  description: 'Portafolio Profesional de Analista Programador y QA',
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