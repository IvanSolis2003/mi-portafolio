import ProjectCard from 'src/components/ProjectCard';
import SkillSection from 'src/components/SkillSection';
import ContactForm from 'src/components/ContactForm';
import { PROJECTS } from 'src/constants/projects';

export default function HomePage() {
  return (
    <main className="min-h-screen font-sans text-slate-100 relative z-10">

      {/* SECCIÓN HERO / PERFIL PROFESIONAL */}
      <header className="border-b border-white/10 relative overflow-hidden">
        {/* Efecto blur de fondo si es necesario extra */}
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm -z-10"></div>
        <div className="max-w-6xl mx-auto px-8 py-16 md:py-24 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-white drop-shadow-lg">
              Iván Solís
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-400 mb-6 drop-shadow-md">
              Analista Programador | Full Stack Developer
            </h2>
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed mb-10 drop-shadow-sm">
              Especializado en el desarrollo de aplicaciones backend con <strong>Node.js</strong> y <strong>PHP (Laravel)</strong>,
              y frontend moderno con <strong>Next.js</strong> y <strong>React</strong>. Cuento con sólida formación en ingeniería de software,
              diseño de APIs y bases de datos relacionales, integrando buenas prácticas y <strong>testing automatizado</strong> para
              garantizar soluciones escalables y mantenibles.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="/CV_ivan_solis.pdf"
                download
                className="bg-blue-600/90 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/50 border border-blue-400/30"
              >
                Descargar CV (Harvard Style)
              </a>
              <a
                href="https://github.com/IvanSolis2003"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all hover:border-white/40"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-8 py-20 space-y-32">

        {/* SECCIÓN DE PROYECTOS */}
        <section id="proyectos">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Proyectos Destacados</h2>
            <div className="h-px flex-1 bg-white/20"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </section>

        {/* SECCIÓN DE HABILIDADES (MALLA CURRICULAR) */}
        <section id="habilidades">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Habilidades Técnicas</h2>
            <div className="h-px flex-1 bg-white/20"></div>
          </div>
          <SkillSection />
        </section>

        {/* TRAYECTORIA Y LIDERAZGO (REIFSTORE) */}
        <section id="experiencia" className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <h2 className="text-3xl font-bold mb-8 text-white">Trayectoria y Liderazgo</h2>
          <div className="border-l-4 border-blue-500 pl-6 space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h3 className="text-xl font-bold text-slate-100">Jefe de Tienda / Subjefe — Reifschneider (Apple Premium Reseller)</h3>
              <span className="text-slate-400 font-medium italic">2009 — 2021</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-lg">
              Liderazgo de equipos multidisciplinarios en sucursales de alta relevancia tecnológica en Santiago.
              Esta etapa consolidó mis capacidades de <strong className="text-white">gestión operativa, resolución de problemas críticos y adaptabilidad</strong>,
              habilidades transversales que hoy aplico en el análisis y desarrollo de software.
            </p>
          </div>
        </section>

        {/* SECCIÓN DE EDUCACIÓN */}
        <section id="educacion" className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
          <h2 className="text-3xl font-bold mb-8 text-white">Educación</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-6">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="text-xl font-bold text-slate-100">Analista Programador (TNS)</h3>
                <span className="text-slate-400 font-medium italic">2024 — 2026</span>
              </div>
              <p className="text-slate-300 text-lg mt-1">CFT San Agustín, Talca • <strong className="text-white">Egresado</strong></p>
            </div>
            <div className="border-l-4 border-blue-500 pl-6">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="text-xl font-bold text-slate-100">Ingeniería en Administración Agroindustrial</h3>
                <span className="text-slate-400 font-medium italic">2003 — 2006</span>
              </div>
              <p className="text-slate-300 text-lg mt-1">UTEM, Santiago • 5 Semestres</p>
            </div>
          </div>
        </section>
        {/* FORMULARIO DE CONTACTO */}
        <section id="contacto" className="pb-20">
          <ContactForm />
        </section>

      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12">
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
  );
}