import ProjectsSection from 'src/components/ProjectsSection';
import SkillSection from 'src/components/SkillSection';
import GithubActivity from 'src/components/GithubActivity';
import ContactForm from 'src/components/ContactForm';
import AnimatedSection from 'src/components/AnimatedSection';
import Navbar from 'src/components/Navbar';
import TypingEffect from 'src/components/TypingEffect';
import ParticlesBg from 'src/components/ParticlesBg';
import HeroStats from 'src/components/HeroStats';
import HeroOrbit from 'src/components/HeroOrbit';
import EmailCopy from 'src/components/EmailCopy';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen font-sans text-slate-100 relative z-10">

        {/* SECCIÓN HERO / PERFIL PROFESIONAL */}
        <header className="border-b border-slate-200 dark:border-white/10 relative overflow-hidden pt-16">
          <div className="absolute inset-0 bg-slate-100/60 dark:bg-slate-900/40 backdrop-blur-sm -z-10"></div>
          <ParticlesBg />
          <div className="max-w-6xl mx-auto px-8 py-16 md:py-24 relative z-10">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16">

              {/* Foto de perfil */}
              <div className="w-full max-w-[400px] flex-shrink-0 order-first md:order-last md:w-[400px]">
                <HeroOrbit />
              </div>

              {/* Texto */}
              <div className="flex-1">
                {/* Badge disponible */}
                <div className="inline-flex items-center gap-2 bg-transparent border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-4 py-1.5 rounded-none text-sm font-semibold mb-6">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  Disponible para proyectos
                </div>

                <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-slate-900 dark:text-white">
                  Iván Solís
                </h1>
                <h2 className="text-2xl md:text-3xl font-semibold mb-6 h-10 text-slate-700 dark:text-slate-100">
                  <TypingEffect />
                </h2>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 leading-relaxed mb-10">
                  Desarrollo aplicaciones web de punta a punta con <strong>TypeScript, Node.js, GraphQL y Next.js</strong> sobre{" "}
                  <strong>AWS serverless</strong>, y automatizo procesos de PYMEs con <strong>n8n</strong>. Vengo de más de una década
                  liderando equipos en retail tecnológico, por eso diseño pensando en el negocio.
                </p>

                {/* MÉTRICAS */}
                <HeroStats />

                {/* SOCIAL LINKS */}
                <div className="flex items-center gap-4 mb-10">
                  <a
                    href="https://github.com/IvanSolis2003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 bg-transparent border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white px-4 py-2.5 rounded-none font-medium shadow-[2px_2px_0px_rgba(148,163,184,0.5)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:shadow-[3px_3px_0px_rgba(148,163,184,0.5)] dark:hover:shadow-[3px_3px_0px_rgba(255,255,255,0.2)] hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgba(148,163,184,0.5)] dark:active:shadow-[1px_1px_0px_rgba(255,255,255,0.2)] active:translate-x-px active:translate-y-px transition-all duration-200"
                    aria-label="GitHub"
                  >
                    <svg className="w-5 h-5 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/iván-solís-m"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 bg-transparent border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white px-4 py-2.5 rounded-none font-medium shadow-[2px_2px_0px_rgba(148,163,184,0.5)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:shadow-[3px_3px_0px_rgba(148,163,184,0.5)] dark:hover:shadow-[3px_3px_0px_rgba(255,255,255,0.2)] hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgba(148,163,184,0.5)] dark:active:shadow-[1px_1px_0px_rgba(255,255,255,0.2)] active:translate-x-px active:translate-y-px transition-all duration-200"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a
                    href="mailto:Ivan.solis20.m@gmail.com"
                    className="group inline-flex items-center gap-2 bg-transparent border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white px-4 py-2.5 rounded-none font-medium shadow-[2px_2px_0px_rgba(148,163,184,0.5)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:shadow-[3px_3px_0px_rgba(148,163,184,0.5)] dark:hover:shadow-[3px_3px_0px_rgba(255,255,255,0.2)] hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgba(148,163,184,0.5)] dark:active:shadow-[1px_1px_0px_rgba(255,255,255,0.2)] active:translate-x-px active:translate-y-px transition-all duration-200"
                    aria-label="Email"
                  >
                    <svg className="w-5 h-5 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span className="text-sm">Email</span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="#proyectos"
                    className="inline-flex items-center gap-2 bg-blue-500 text-white px-7 py-3.5 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-600 hover:shadow-[4px_4px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
                  >
                    Ver proyectos
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                  </a>
                  <a
                    href="/CV_Ivan_Solis.pdf"
                    download
                    className="inline-flex items-center gap-2 bg-transparent text-blue-500 px-7 py-3.5 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(59,130,246)] hover:shadow-[4px_4px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgb(59,130,246)] active:translate-x-px active:translate-y-px transition-all duration-200"
                  >
                    Descargar CV
                  </a>
                </div>

                <EmailCopy />
              </div>

            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-8 py-20 space-y-32">

          {/* SECCIÓN SOBRE MÍ */}
          <AnimatedSection>
            <section id="sobre-mi">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white ">Sobre mí</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    Mi camino hacia el desarrollo de software no fue el tradicional. Pasé más de una década liderando equipos en una tienda Apple Premium Reseller en Santiago, donde aprendí que la tecnología solo tiene valor cuando resuelve problemas reales para personas reales.
                  </p>
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    Hoy vivo en <strong className="text-slate-800 dark:text-white">Talca, Región del Maule</strong>, titulado como <strong className="text-slate-800 dark:text-white">Técnico de Nivel Superior en Programación y Análisis de Sistemas</strong> (con distinción máxima) y trabajando como <strong className="text-slate-800 dark:text-white">Desarrollador Full Stack en Hazlo Ágil</strong>. Combino esa experiencia en gestión con el desarrollo de aplicaciones web completas — desde el backend hasta la interfaz — con énfasis en código limpio, escalable y orientado al negocio.
                  </p>
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    Me apasionan los proyectos con impacto local: automatizaciones para PYMEs, sistemas que reemplazan procesos manuales, y soluciones que funcionan para el Chile real, no solo para Santiago.
                  </p>
                </div>

                <aside className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 md:p-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-6">Datos rápidos</h3>
                  <dl className="space-y-5">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ubicación</dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-100">Talca, Región del Maule · remoto</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Hoy</dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-100">Desarrollador de Software en HazloÁgil</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Stack actual</dt>
                      <dd className="mt-1 text-slate-800 dark:text-slate-100">TypeScript · Node.js · GraphQL · AWS · n8n</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Trayectoria</dt>
                      <dd className="mt-2 space-y-2 text-slate-800 dark:text-slate-100">
                        <p><span className="font-semibold text-blue-600 dark:text-blue-400">2009–21</span> · Jefe de tienda (Apple Premium Reseller, Santiago)</p>
                        <p><span className="font-semibold text-blue-600 dark:text-blue-400">2024–26</span> · Programación y Análisis de Sistemas (CFT San Agustín, distinción máxima)</p>
                        <p><span className="font-semibold text-blue-600 dark:text-blue-400">2026</span> · Desarrollador Full Stack (HazloÁgil, remoto)</p>
                      </dd>
                    </div>
                  </dl>
                </aside>
              </div>
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE PROYECTOS */}
          <AnimatedSection>
            <section id="proyectos">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-white ">Proyectos Destacados</h2>
                <div className="h-px flex-1 bg-white/20"></div>
              </div>
              <ProjectsSection />
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE HABILIDADES */}
          <AnimatedSection>
            <section id="habilidades">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-white ">Habilidades Técnicas</h2>
                <div className="h-px flex-1 bg-white/20"></div>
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

          {/* TRAYECTORIA Y LIDERAZGO */}
          <AnimatedSection>
            <section id="experiencia" className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl p-8 md:p-12 hover:border-slate-300 dark:hover:border-white/25 hover:border-l-blue-500 transition-all duration-300">
              <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Experiencia Profesional</h2>
              <div className="space-y-8">

                <div className="border-l-4 border-blue-500 pl-6 space-y-2">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Desarrollador de Software — Hazlo Ágil</h3>
                    <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium italic">
                      <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span></span>
                      may. 2026 — Actualidad
                    </span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 italic">Jornada completa · Remoto</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300 leading-relaxed text-lg marker:text-blue-500">
                    <li>Desarrollo Full Stack en proyectos de clientes con <strong className="text-slate-900 dark:text-white">TypeScript, Node.js, Apollo Federation (GraphQL)</strong> y <strong className="text-slate-900 dark:text-white">PostgreSQL</strong>.</li>
                    <li>Infraestructura en <strong className="text-slate-900 dark:text-white">AWS</strong> con <strong className="text-slate-900 dark:text-white">Serverless Framework</strong>.</li>
                    <li>Sitios <strong className="text-slate-900 dark:text-white">WordPress</strong> en la plataforma SaaS multisite TVV, con metodología <strong className="text-slate-900 dark:text-white">Scrum</strong>.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-blue-500 pl-6 space-y-2">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Practicante Analista Programador Full Stack — Hazlo Ágil</h3>
                    <span className="text-slate-500 dark:text-slate-400 font-medium italic">mar. 2026 — may. 2026</span>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400 italic">Contrato de formación · Remoto</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300 leading-relaxed text-lg marker:text-blue-500">
                    <li>Implementación y consumo de APIs <strong className="text-slate-900 dark:text-white">GraphQL</strong> con Apollo Federation.</li>
                    <li>Integración con servicios <strong className="text-slate-900 dark:text-white">AWS</strong> y desarrollo <strong className="text-slate-900 dark:text-white">serverless</strong>.</li>
                    <li><strong className="text-slate-900 dark:text-white">PostgreSQL</strong> con <strong className="text-slate-900 dark:text-white">Sequelize</strong> y trabajo en equipo con <strong className="text-slate-900 dark:text-white">Scrum</strong>.</li>
                  </ul>
                </div>

                <div className="border-l-4 border-blue-500 pl-6 space-y-2">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Jefe de Tienda / Subjefe — Reifschneider (Apple Premium Reseller)</h3>
                    <span className="text-slate-500 dark:text-slate-400 font-medium italic">2009 — 2021</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300 leading-relaxed text-lg marker:text-blue-500">
                    <li>Liderazgo de equipos multidisciplinarios en sucursales de alta relevancia tecnológica en Santiago.</li>
                    <li>Gestión operativa y resolución de problemas críticos, habilidades que hoy aplico en el análisis y desarrollo de software.</li>
                  </ul>
                </div>

              </div>
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE EDUCACIÓN */}
          <AnimatedSection>
            <section id="educacion" className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-slate-200 dark:border-white/15 border-l-[3px] border-l-emerald-500 rounded-none rounded-r-xl p-8 md:p-12 hover:border-slate-300 dark:hover:border-white/25 hover:border-l-emerald-500 transition-all duration-300">
              <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Educación</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-6">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Técnico de Nivel Superior en Programación y Análisis de Sistemas</h3>
                    <span className="text-slate-500 dark:text-slate-400 font-medium italic">2024 — 2026</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-lg mt-1">CFT San Agustín, Talca • <strong className="text-emerald-600 dark:text-emerald-400">Titulado con distinción máxima (6,2)</strong></p>
                </div>
                <div className="border-l-4 border-blue-500 pl-6">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Ingeniería en Administración Agroindustrial</h3>
                    <span className="text-slate-500 dark:text-slate-400 font-medium italic">2003 — 2006</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-lg mt-1">UTEM, Santiago • 5 Semestres</p>
                </div>
              </div>
            </section>
          </AnimatedSection>

          {/* FORMULARIO DE CONTACTO */}
          <AnimatedSection>
            <section id="contacto" className="pb-20">
              <ContactForm />
            </section>
          </AnimatedSection>

        </div>

        {/* FOOTER */}
        <footer className="bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 py-12">
          <div className="max-w-6xl mx-auto px-8 text-center">
            <p className="text-sm">
              © {new Date().getFullYear()} — Iván Solís. Construido con Next.js, TypeScript y Tailwind CSS.
            </p>
            <p className="text-xs mt-2 text-slate-500">
              Talca, Región del Maule, Chile.
            </p>
            <p className="text-xs mt-4 text-slate-500 dark:text-slate-400">
              Desarrollado con <span className="text-red-500" aria-label="amor" role="img">❤️</span> por{" "}
              <a
                href="https://iasmtech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center min-h-10 font-semibold text-blue-500 hover:text-blue-400 hover:underline transition-colors"
              >
                iasmtech.com
              </a>
            </p>
          </div>
        </footer>

      </main>
    </>
  );
}