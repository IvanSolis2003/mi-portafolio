import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TechList from "@/components/TechList";
import ParticlesBg from "@/components/ParticlesBg";
import AnimatedSection from "@/components/AnimatedSection";
import SeccionesPortafolio from "@/components/SeccionesPortafolio";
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

function TituloSeccion({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{children}</h2>
      <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
    </div>
  );
}

const estiloTarjeta =
  "bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl hover:border-slate-300 dark:hover:border-white/25 hover:border-l-blue-500 transition-all duration-300";

const estiloNavegacion = `${estiloTarjeta} group flex flex-col gap-1 p-5`;

export default async function ProyectoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const indice = PROJECTS.findIndex((p) => p.slug === slug);
  if (indice === -1) notFound();

  const project = PROJECTS[indice];
  const caso = project.casoEstudio;
  const capturaAdicional = project.destacado?.imagen !== project.image ? project.destacado?.imagen : undefined;
  const anterior = indice > 0 ? PROJECTS[indice - 1] : null;
  const siguiente = indice < PROJECTS.length - 1 ? PROJECTS[indice + 1] : null;

  return (
    <>
      <Navbar />
      <main id="contenido-principal" tabIndex={-1} className="min-h-screen font-sans text-slate-900 dark:text-slate-100 relative z-10">
        <header className="border-b border-slate-200 dark:border-white/10 relative overflow-hidden pt-16">
          <div className="absolute inset-0 bg-slate-100/60 dark:bg-slate-900/40 backdrop-blur-sm -z-10"></div>
          <ParticlesBg />
          <div className="max-w-6xl mx-auto px-8 py-16 md:py-24 relative z-10">
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 min-h-10 mb-6 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline"
            >
              <span aria-hidden="true">←</span> Volver a proyectos
            </Link>

            <div className="mb-6">
              <span className="inline-flex items-center bg-transparent border border-blue-500/30 text-blue-700 dark:text-blue-400 px-4 py-1.5 rounded-none text-sm font-semibold">
                {project.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-slate-900 dark:text-white max-w-4xl">
              {project.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 leading-relaxed mb-10 max-w-3xl">
              {project.description}
            </p>

            {caso && (
              <dl className="mb-8 max-w-3xl border-l-[3px] border-blue-500 pl-4">
                <dt className="text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-slate-400">Mi rol</dt>
                <dd className="mt-1 text-base font-semibold text-slate-900 dark:text-white">{caso.rol}</dd>
              </dl>
            )}

            <div className="flex flex-wrap items-center gap-4">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-700 hover:shadow-[4px_4px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
                >
                  Ver demo
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {!project.demo && project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-7 py-3.5 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-700 hover:shadow-[4px_4px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
                >
                  Ver código
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.testCredentials && (
                <a href="#acceso-prueba" className="inline-flex items-center min-h-11 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline">Acceso de prueba ↓</a>
              )}
            </div>
          </div>
        </header>

        <SeccionesPortafolio>
          {project.image && (
            <AnimatedSection>
              <section>
                <TituloSeccion>Vista del proyecto</TituloSeccion>
                <div className="space-y-6">
                  <figure className={`${estiloTarjeta} overflow-hidden`}>
                    <div className="relative w-full aspect-[2/1] bg-slate-100 dark:bg-slate-900">
                      <Image
                        src={capturaAdicional ?? project.image}
                        alt={capturaAdicional ? "Interfaz pública de " + project.title : (project.altImagen ?? project.title)}
                        fill
                        priority
                        sizes="(max-width: 1152px) 100vw, 1152px"
                        className="object-contain"
                      />
                    </div>
                    <figcaption className="p-4 text-sm text-slate-600 dark:text-slate-300">
                      {capturaAdicional ? "Interfaz pública del proyecto" : (project.pieImagen ?? "Captura de la aplicación")}
                    </figcaption>
                  </figure>
                  {project.capturaExtra && (
                    <figure className={`${estiloTarjeta} overflow-hidden`}>
                      <div className="bg-slate-100 dark:bg-slate-900">
                        <Image
                          src={project.capturaExtra.src}
                          alt={project.capturaExtra.alt}
                          width={project.capturaExtra.ancho}
                          height={project.capturaExtra.alto}
                          sizes="(max-width: 1152px) 100vw, 1152px"
                          className="w-full h-auto"
                        />
                      </div>
                      <figcaption className="p-4 text-sm text-slate-600 dark:text-slate-300">{project.capturaExtra.pie}</figcaption>
                    </figure>
                  )}
                  {capturaAdicional && (
                    <figure className={`${estiloTarjeta} overflow-hidden`}>
                      <div className="relative w-full aspect-[16/9] bg-slate-100 dark:bg-slate-900">
                        <Image
                          src={project.image}
                          alt={"Flujos de automatización de " + project.title}
                          fill
                          sizes="(max-width: 1152px) 100vw, 1152px"
                          className="object-contain"
                        />
                      </div>
                      <figcaption className="p-4 text-sm text-slate-600 dark:text-slate-300">Flujos de automatización</figcaption>
                    </figure>
                  )}
                </div>
              </section>
            </AnimatedSection>
          )}

          {(project.problem || project.solution) && (
            <AnimatedSection>
              <section>
                <TituloSeccion>Problemática y solución</TituloSeccion>
                <div className={`${estiloTarjeta} p-8 md:p-12`}>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {project.problem && (
                      <div className="border-l-4 border-blue-500 pl-6">
                        <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">Problemática</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{project.problem}</p>
                      </div>
                    )}
                    {project.solution && (
                      <div className="border-l-4 border-blue-500 pl-6">
                        <h3 className="text-xl font-bold mb-3 text-slate-800 dark:text-slate-100">Solución</h3>
                        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">{project.solution}</p>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            </AnimatedSection>
          )}

          {caso && (
            <AnimatedSection>
              <section>
                <TituloSeccion>Arquitectura y decisiones técnicas</TituloSeccion>
                <dl className={`grid grid-cols-1 ${caso.arquitectura.length === 4 ? "md:grid-cols-2" : "md:grid-cols-3"} gap-4 mb-8`}>
                  {caso.arquitectura.map(([capa, tecnologia]) => (
                    <div key={capa} className={`${estiloTarjeta} p-5`}>
                      <dt className="text-sm font-bold text-slate-900 dark:text-white mb-2">{capa}</dt>
                      <dd className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{tecnologia}</dd>
                    </div>
                  ))}
                </dl>
                <div className={`${estiloTarjeta} p-6 md:p-8`}>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Decisiones de implementación</h3>
                  <ul className="list-disc pl-5 space-y-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {caso.decisiones.map((decision) => <li key={decision}>{decision}</li>)}
                  </ul>
                </div>
              </section>
            </AnimatedSection>
          )}

          {caso && (
            <AnimatedSection>
              <section>
                <TituloSeccion>Resultado del proyecto</TituloSeccion>
                <div className={`${estiloTarjeta} p-6 md:p-8`}>
                  <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">{caso.resultado}</p>
                </div>
              </section>
            </AnimatedSection>
          )}

          {project.testCredentials && (
            <AnimatedSection>
              <section id="acceso-prueba">
                <TituloSeccion>Credenciales de prueba</TituloSeccion>
                <div className="bg-transparent border border-emerald-400/20 rounded-none p-6 md:p-8">
                  <div className="space-y-1.5 text-base">
                    <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Usuario:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-700 dark:text-emerald-300 break-all">{project.testCredentials.user}</code></p>
                    <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Clave:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-700 dark:text-emerald-300 break-all">{project.testCredentials.password}</code></p>
                    <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Rol:</span> <span className="text-emerald-700 dark:text-emerald-300 font-medium">{project.testCredentials.role}</span></p>
                  </div>
                </div>
              </section>
            </AnimatedSection>
          )}

          <AnimatedSection>
            <section>
              <TituloSeccion>Tecnologías</TituloSeccion>
              <div className={`${estiloTarjeta} p-8 md:p-12`}>
                <TechList tags={project.tags} mostrarEtiquetas />
              </div>
            </section>
          </AnimatedSection>

          <AnimatedSection>
            <nav aria-label="Otros proyectos" className="pb-12">
              <TituloSeccion>Otros proyectos</TituloSeccion>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {anterior ? (
                  <Link href={`/proyectos/${anterior.slug}`} className={estiloNavegacion}>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">← Anterior</span>
                    <span className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">{anterior.title}</span>
                  </Link>
                ) : (
                  <span aria-hidden="true" className="hidden md:block" />
                )}
                {siguiente && (
                  <Link href={`/proyectos/${siguiente.slug}`} className={`${estiloNavegacion} md:text-right`}>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Siguiente →</span>
                    <span className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">{siguiente.title}</span>
                  </Link>
                )}
              </div>
            </nav>
          </AnimatedSection>
        </SeccionesPortafolio>

        <Footer />
      </main>
    </>
  );
}
