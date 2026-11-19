import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TechList from "@/components/TechList";
import { PROJECTS } from "@/constants/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.title} | Iván Solís`,
    description: project.description,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `/proyectos/${project.slug}`,
      type: "article",
      locale: "es_CL",
      ...(project.image ? { images: [project.image] } : {}),
    },
  };
}

const estiloBotonPrimario =
  "inline-flex items-center gap-2 min-h-10 bg-blue-500 text-white px-6 py-2.5 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-600 hover:shadow-[4px_4px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200";

const estiloNavegacion =
  "group flex flex-col gap-1 border border-slate-200 dark:border-white/15 rounded-xl p-4 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl hover:border-blue-500/60 transition-colors";

export default async function ProyectoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const indice = PROJECTS.findIndex((p) => p.slug === slug);
  if (indice === -1) notFound();

  const project = PROJECTS[indice];
  const anterior = indice > 0 ? PROJECTS[indice - 1] : null;
  const siguiente = indice < PROJECTS.length - 1 ? PROJECTS[indice + 1] : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen font-sans relative z-10 pt-24">
        <article className="max-w-4xl mx-auto px-8 pb-24">
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-2 min-h-10 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span aria-hidden="true">←</span> Volver a proyectos
          </Link>

          <header className="mt-4 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-500">{project.category}</span>
            <h1 className="mt-2 text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {project.title}
            </h1>
          </header>

          {project.image && (
            <div className="relative w-full aspect-[2/1] mb-8 overflow-hidden border border-slate-200 dark:border-white/15 rounded-xl bg-slate-100 dark:bg-slate-900">
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}

          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-10">{project.description}</p>

          {(project.problem || project.solution) && (
            <div className="space-y-8 mb-10">
              {project.problem && (
                <section>
                  <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Problemática</h2>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.problem}</p>
                </section>
              )}
              {project.solution && (
                <section>
                  <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Solución</h2>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.solution}</p>
                </section>
              )}
            </div>
          )}

          {project.testCredentials && (
            <section className="mb-10 bg-transparent border border-emerald-400/20 rounded-none p-5">
              <h2 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-3">🔑 Credenciales de Prueba</h2>
              <div className="space-y-1.5 text-sm">
                <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Usuario:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-300 break-all">{project.testCredentials.user}</code></p>
                <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Clave:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-300 break-all">{project.testCredentials.password}</code></p>
                <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Rol:</span> <span className="text-emerald-600 dark:text-emerald-300 font-medium">{project.testCredentials.role}</span></p>
              </div>
            </section>
          )}

          <section className="mb-10">
            <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Tecnologías</h2>
            <TechList tags={project.tags} />
          </section>

          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className={estiloBotonPrimario}>
              Ver Proyecto
              <span aria-hidden="true">↗</span>
            </a>
          )}

          <nav aria-label="Otros proyectos" className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {anterior ? (
              <Link href={`/proyectos/${anterior.slug}`} className={estiloNavegacion}>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">← Anterior</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">{anterior.title}</span>
              </Link>
            ) : (
              <span aria-hidden="true" className="hidden sm:block" />
            )}
            {siguiente && (
              <Link href={`/proyectos/${siguiente.slug}`} className={`${estiloNavegacion} sm:text-right`}>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Siguiente →</span>
                <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors">{siguiente.title}</span>
              </Link>
            )}
          </nav>
        </article>
        <Footer />
      </main>
    </>
  );
}
