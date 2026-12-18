import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ParticlesBg from "@/components/ParticlesBg";
import AnimatedSection from "@/components/AnimatedSection";
import SeccionesPortafolio from "@/components/SeccionesPortafolio";
import ProjectsSection from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: "Proyectos | Iván Solís",
  description:
    "Todos los proyectos de Iván Solís: e-commerce, sistemas, sitios web y automatizaciones, con su problemática, solución y tecnologías.",
  alternates: { canonical: "/proyectos" },
  openGraph: {
    title: "Proyectos | Iván Solís",
    description: "E-commerce, sistemas, sitios web y automatizaciones con su problemática, solución y tecnologías.",
    url: "/proyectos",
    type: "website",
    locale: "es_CL",
  },
};

export default function ProyectosPage() {
  return (
    <>
      <Navbar />
      <main id="contenido-principal" tabIndex={-1} className="min-h-screen font-sans text-slate-900 dark:text-slate-100 relative z-10">
        <header className="border-b border-slate-200 dark:border-white/10 relative overflow-hidden pt-16">
          <div className="absolute inset-0 bg-slate-100/60 dark:bg-slate-900/40 backdrop-blur-sm -z-10"></div>
          <ParticlesBg />
          <div className="max-w-6xl mx-auto px-8 py-16 md:py-24 relative z-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-10 mb-6 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline"
            >
              <span aria-hidden="true">←</span> Volver al inicio
            </Link>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-slate-900 dark:text-white">
              Proyectos
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 leading-relaxed max-w-3xl">
              E-commerce, sistemas, sitios web y automatizaciones, con la problemática que resuelven, su solución y las tecnologías usadas.
            </p>
          </div>
        </header>

        <SeccionesPortafolio>
          <AnimatedSection>
            <section>
              <ProjectsSection />
            </section>
          </AnimatedSection>
        </SeccionesPortafolio>

        <Footer />
      </main>
    </>
  );
}
