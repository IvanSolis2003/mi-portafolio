import ProjectCard from 'src/components/ProjectCard';
import SkillSection from 'src/components/SkillSection';
import ContactForm from 'src/components/ContactForm';
import AnimatedSection from 'src/components/AnimatedSection';
import Navbar from 'src/components/Navbar';
import TypingEffect from 'src/components/TypingEffect';
import ParticlesBg from 'src/components/ParticlesBg';
import GitHubStats from 'src/components/GitHubStats';
import { PROJECTS } from 'src/constants/projects';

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
              <div className="flex-shrink-0 order-first md:order-last md:pt-2">
                <div className="w-36 h-36 md:w-52 md:h-52 rounded-full overflow-hidden border-4 border-blue-500/50 shadow-2xl shadow-blue-900/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/avatar.jpg"
                    alt="Iván Solís"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Texto */}
              <div className="flex-1">
                {/* Badge disponible */}
                <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  Disponible para proyectos
                </div>

                <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-slate-900 dark:text-white drop-shadow-lg">
                  Iván Solís
                </h1>
                <h2 className="text-2xl md:text-3xl font-semibold mb-6 drop-shadow-md h-10 text-slate-700 dark:text-slate-100">
                  <TypingEffect />
                </h2>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 leading-relaxed mb-10 drop-shadow-sm">
                  Especializado en el desarrollo de aplicaciones backend con <strong>Node.js</strong> y <strong>PHP (Laravel)</strong>,
                  y frontend moderno con <strong>Next.js</strong> y <strong>React</strong>. Cuento con sólida formación en ingeniería de software,
                  diseño de APIs y bases de datos relacionales, integrando buenas prácticas y <strong>testing automatizado</strong> para
                  garantizar soluciones escalables y mantenibles.
                </p>

                {/* SOCIAL LINKS */}
                <div className="flex items-center gap-4 mb-10">
                  <a
                    href="https://github.com/IvanSolis2003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 bg-slate-100 dark:bg-white/10 backdrop-blur-md border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white px-4 py-2.5 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-white/20 transition-all hover:border-slate-400 dark:hover:border-white/40 hover:scale-105"
                    aria-label="GitHub"
                  >
                    <svg className="w-5 h-5 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" /></svg>
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/iv%C3%A1n-sol%C3%ADs-manqueo-57a00b2b8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 bg-slate-100 dark:bg-white/10 backdrop-blur-md border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white px-4 py-2.5 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-white/20 transition-all hover:border-slate-400 dark:hover:border-white/40 hover:scale-105"
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a
                    href="mailto:Ivan.solis20.m@gmail.com"
                    className="group flex items-center gap-2 bg-slate-100 dark:bg-white/10 backdrop-blur-md border border-slate-300 dark:border-white/20 text-slate-800 dark:text-white px-4 py-2.5 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-white/20 transition-all hover:border-slate-400 dark:hover:border-white/40 hover:scale-105"
                    aria-label="Email"
                  >
                    <svg className="w-5 h-5 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span className="text-sm">Email</span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="/CV_ivan_solis.pdf"
                    download
                    className="bg-blue-600/90 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/50 border border-blue-400/30"
                  >
                    Descargar CV
                  </a>
                  <a
                    href="https://wa.me/56990457931"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-emerald-600/90 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-500 transition-all shadow-lg shadow-emerald-900/50 border border-emerald-400/30"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </a>
                </div>
              </div>

            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-8 py-20 space-y-32">

          {/* SECCIÓN SOBRE MÍ */}
          <AnimatedSection>
            <section id="sobre-mi">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white drop-shadow-md">Sobre mí</h2>
                <div className="h-px flex-1 bg-slate-200 dark:bg-white/20"></div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="space-y-6">
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    Mi camino hacia el desarrollo de software no fue el tradicional. Pasé más de una década liderando equipos en una tienda Apple Premium Reseller en Santiago, donde aprendí que la tecnología solo tiene valor cuando resuelve problemas reales para personas reales.
                  </p>
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    Hoy vivo en <strong className="text-slate-800 dark:text-white">Talca, Región del Maule</strong>, y combino esa experiencia en gestión con formación técnica como <strong className="text-slate-800 dark:text-white">Analista Programador</strong> en el CFT San Agustín. Me especializo en construir aplicaciones web completas — desde el backend hasta la interfaz — con énfasis en código limpio, escalable y orientado al negocio.
                  </p>
                  <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    Me apasionan los proyectos con impacto local: automatizaciones para PYMEs, sistemas que reemplazan procesos manuales, y soluciones que funcionan para el Chile real, no solo para Santiago.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    {["Resolución de problemas", "Trabajo en equipo", "Gestión de proyectos", "Adaptabilidad"].map((trait) => (
                      <span key={trait} className="px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">GitHub Activity</p>
                  <GitHubStats />
                </div>
              </div>
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE PROYECTOS */}
          <AnimatedSection>
            <section id="proyectos">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Proyectos Destacados</h2>
                <div className="h-px flex-1 bg-white/20"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {PROJECTS.map((project, index) => (
                  <AnimatedSection key={index} delay={index * 0.15}>
                    <ProjectCard project={project} />
                  </AnimatedSection>
                ))}
              </div>
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE HABILIDADES */}
          <AnimatedSection>
            <section id="habilidades">
              <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Habilidades Técnicas</h2>
                <div className="h-px flex-1 bg-white/20"></div>
              </div>
              <SkillSection />
            </section>
          </AnimatedSection>

          {/* TRAYECTORIA Y LIDERAZGO */}
          <AnimatedSection>
            <section id="experiencia" className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-slate-200 dark:border-white/15 rounded-3xl p-8 md:p-12 shadow-2xl hover:border-blue-500/30 hover:shadow-blue-900/20 transition-all duration-300">
              <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Trayectoria y Liderazgo</h2>
              <div className="border-l-4 border-blue-500 pl-6 space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Jefe de Tienda / Subjefe — Reifschneider (Apple Premium Reseller)</h3>
                  <span className="text-slate-500 dark:text-slate-400 font-medium italic">2009 — 2021</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                  Liderazgo de equipos multidisciplinarios en sucursales de alta relevancia tecnológica en Santiago.
                  Esta etapa consolidó mis capacidades de <strong className="text-slate-900 dark:text-white">gestión operativa, resolución de problemas críticos y adaptabilidad</strong>,
                  habilidades transversales que hoy aplico en el análisis y desarrollo de software.
                </p>
              </div>
            </section>
          </AnimatedSection>

          {/* SECCIÓN DE EDUCACIÓN */}
          <AnimatedSection>
            <section id="educacion" className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-slate-200 dark:border-white/15 rounded-3xl p-8 md:p-12 shadow-2xl hover:border-blue-500/30 hover:shadow-blue-900/20 transition-all duration-300">
              <h2 className="text-3xl font-bold mb-8 text-slate-900 dark:text-white">Educación</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-6">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Analista Programador (TNS)</h3>
                    <span className="text-slate-500 dark:text-slate-400 font-medium italic">2024 — 2026</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-lg mt-1">CFT San Agustín, Talca • <strong className="text-slate-900 dark:text-white">Egresado</strong></p>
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
              © {new Date().getFullYear()} — Iván Solís. Desarrollado con Next.js, TypeScript y Tailwind CSS.
            </p>
            <p className="text-xs mt-2 text-slate-500">
              Talca, Región del Maule, Chile.
            </p>
          </div>
        </footer>

      </main>
    </>
  );
}