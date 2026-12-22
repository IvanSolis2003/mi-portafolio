import Link from 'next/link';
import ProjectsList from 'src/components/ProjectsList';
import SkillSection from 'src/components/SkillSection';
import GithubActivity from 'src/components/GithubActivity';
import ContactForm from 'src/components/ContactForm';
import AnimatedSection from 'src/components/AnimatedSection';
import SeccionesPortafolio from 'src/components/SeccionesPortafolio';
import Navbar from 'src/components/Navbar';
import ParticlesBg from 'src/components/ParticlesBg';
import HeroStats from 'src/components/HeroStats';
import HeroOrbit from 'src/components/HeroOrbit';
import FranjaIndicadores from 'src/components/FranjaIndicadores';
import Footer from 'src/components/Footer';
import TextoConNegritas from 'src/components/TextoConNegritas';
import { CONTACTO, DATOS_RAPIDOS, EDUCACION, EXPERIENCIA, FORMACION_PROYECTADA, NOMBRE, PRESENTACION_PORTADA, RUTAS_FORMACION, SOBRE_MI, TITULO_PORTADA } from 'src/constants/portfolio';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="contenido-principal" tabIndex={-1} className="min-h-screen font-sans text-slate-900 dark:text-slate-100 relative z-10">

        {/* SECCIÓN HERO / PERFIL PROFESIONAL */}
        <header className="border-b border-slate-200 dark:border-white/10 relative overflow-hidden pt-16">
          <div className="absolute inset-0 bg-slate-100/60 dark:bg-slate-900/40 backdrop-blur-sm -z-10"></div>
          <ParticlesBg />
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-9 md:py-16 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.85fr)] gap-6 lg:gap-16 items-center">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 bg-transparent border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-none text-xs sm:text-sm font-semibold mb-4">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  Disponible para oportunidades y proyectos
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-3 tracking-tight text-slate-900 dark:text-white">
                  {NOMBRE}
                </h1>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-blue-700 dark:text-blue-400 mb-4">
                  {TITULO_PORTADA}
                </h2>
                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-200 leading-relaxed mb-3">
                  <TextoConNegritas texto={PRESENTACION_PORTADA} />
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {DATOS_RAPIDOS.ubicacion} · {DATOS_RAPIDOS.hoy}
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                  <Link
                    href="#proyectos"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white min-h-11 px-5 py-3 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-700 hover:shadow-[4px_4px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
                  >
                    Ver proyectos
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </Link>
                  <a
                    href={CONTACTO.cv}
                    download
                    className="inline-flex items-center gap-2 bg-transparent text-blue-700 dark:text-blue-400 min-h-11 px-5 py-3 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(59,130,246)] hover:shadow-[4px_4px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgb(59,130,246)] active:translate-x-px active:translate-y-px transition-all duration-200"
                  >
                    Descargar CV
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <a
                    href={CONTACTO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 min-h-10 font-medium text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors"
                    aria-label="GitHub"
                  >
                    <svg aria-hidden="true" className="w-5 h-5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a
                    href={CONTACTO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 min-h-10 font-medium text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:underline transition-colors"
                    aria-label="LinkedIn"
                  >
                    <svg aria-hidden="true" className="w-5 h-5 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    <span className="text-sm">LinkedIn</span>
                  </a>
                </div>
              </div>
              <div className="w-full max-w-[240px] lg:max-w-[400px] mx-auto">
                <HeroOrbit />
              </div>
            </div>
            <HeroStats />
          </div>
        </header>

        <SeccionesPortafolio>

          {/* SECCIÓN DE PROYECTOS */}
          <AnimatedSection>
            <section id="proyectos">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Proyectos Destacados</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <ProjectsList />
            </section>
          </AnimatedSection>

          {/* SECCIÓN SOBRE MÍ */}
          <AnimatedSection>
            <section id="sobre-mi">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white ">Sobre mí</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  {SOBRE_MI.map((parrafo) => (
                    <p key={parrafo} className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                      <TextoConNegritas texto={parrafo} className="text-slate-800 dark:text-white" />
                    </p>
                  ))}
                </div>

                <div className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 md:p-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-6">Datos rápidos</h3>
                  <dl className="space-y-5">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ubicación</dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-100">{DATOS_RAPIDOS.ubicacion}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hoy</dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-100">{DATOS_RAPIDOS.hoy}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Stack actual</dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-100">{DATOS_RAPIDOS.stack}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Trayectoria</dt>
                      <dd className="mt-2 space-y-2 text-slate-800 dark:text-slate-100">
                        {DATOS_RAPIDOS.trayectoria.map((hito) => (
                          <p key={hito.periodo}><span className="font-semibold text-blue-700 dark:text-blue-400">{hito.periodo}</span> · {hito.detalle}</p>
                        ))}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>
          </AnimatedSection>

          {/* TRAYECTORIA Y LIDERAZGO */}
          <AnimatedSection>
            <section id="experiencia">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Experiencia Profesional</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <ol className="space-y-5">
                {EXPERIENCIA.map((item) => (
                  <li key={item.cargo} className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-[190px_1fr] gap-4 md:gap-8">
                    <div>
                      <p className={item.actual ? "text-sm font-semibold text-emerald-700 dark:text-emerald-400" : "text-sm font-semibold text-slate-600 dark:text-slate-300"}>{item.periodo}</p>
                      {item.modalidad && <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{item.modalidad}</p>}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{item.cargo}</h3>
                      <ul className="list-disc pl-5 space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed marker:text-blue-500">
                        {item.logros.map((logro) => (
                          <li key={logro}><TextoConNegritas texto={logro} className="text-slate-900 dark:text-white" /></li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE EDUCACIÓN */}
          <AnimatedSection>
            <section id="educacion">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Educación y formación</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {EDUCACION.map((estudio) => (
                  <div key={estudio.titulo} className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-emerald-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 md:p-8">
                    <p className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-2">{estudio.periodo}</p>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{estudio.titulo}</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      <TextoConNegritas texto={estudio.detalle} className="text-emerald-700 dark:text-emerald-400" />
                    </p>
                  </div>
                ))}
                <div className="md:col-span-2 border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 md:p-8">
                  <p className="text-sm font-semibold text-blue-700 dark:text-blue-400 mb-2">{FORMACION_PROYECTADA.periodo}</p>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{FORMACION_PROYECTADA.titulo}</h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{FORMACION_PROYECTADA.detalle}</p>
                </div>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Formación complementaria</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-5">Rutas de estudio y evaluación.</p>
                <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {RUTAS_FORMACION.map((ruta) => (
                    <div key={ruta.area} className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-5">
                      <dt className="font-bold text-slate-900 dark:text-white mb-2">{ruta.area}</dt>
                      <dd className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{ruta.detalle}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE HABILIDADES */}
          <AnimatedSection>
            <section id="habilidades">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Habilidades Técnicas</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <SkillSection />
            </section>
          </AnimatedSection>

          {/* SECCIÓN ACTIVIDAD EN GITHUB */}
          <AnimatedSection>
            <section id="github">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white ">Actividad en GitHub</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <div className="space-y-6">
                <GithubActivity />
              </div>
            </section>
          </AnimatedSection>

          {/* FORMULARIO DE CONTACTO */}
          <AnimatedSection>
            <section id="contacto">
              <ContactForm />
            </section>
          </AnimatedSection>

          {/* INDICADORES DE CHILE Y CLIMA */}
          <AnimatedSection>
            <FranjaIndicadores />
          </AnimatedSection>

        </SeccionesPortafolio>

        {/* FOOTER */}
        <Footer />

      </main>
    </>
  );
}