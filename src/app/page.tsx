import ProjectCard from 'src/components/ProjectCard';
import SkillSection from 'src/components/SkillSection';
import ContactForm from 'src/components/ContactForm';
import { PROJECTS } from 'src/constants/projects';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900">
      
      {/* SECCIÓN HERO / PERFIL PROFESIONAL */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight text-slate-900">
              Iván Solís
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 mb-6">
              Analista Programador | Full Stack Developer & QA
            </h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-10">
              Especializado en el desarrollo de soluciones robustas con <strong>PHP (Laravel)</strong>, 
              <strong>Python (Django)</strong> y arquitecturas modernas con <strong>Next.js</strong>. 
              Con una sólida base en ingeniería de software, combino el desarrollo técnico con el aseguramiento 
              de calidad mediante <strong>Testing automatizado</strong>.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="/cv-ivan-solis.pdf" 
                download 
                className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                Descargar CV (Harvard Style)
              </a>
              <a 
                href="https://github.com/ivanSoli" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all"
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
            <h2 className="text-3xl font-bold tracking-tight">Proyectos Destacados</h2>
            <div className="h-px flex-1 bg-slate-200"></div>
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
            <h2 className="text-3xl font-bold tracking-tight">Habilidades Técnicas</h2>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>
          <SkillSection />
        </section>

        {/* TRAYECTORIA Y LIDERAZGO (REIFSTORE) */}
        <section id="experiencia" className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-slate-900">Trayectoria y Liderazgo</h2>
          <div className="border-l-4 border-blue-600 pl-6 space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h3 className="text-xl font-bold">Jefe de Tienda / Subjefe — Reifschneider (Apple Premium Reseller)</h3>
              <span className="text-slate-500 font-medium italic">2009 — 2021</span>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              Liderazgo de equipos multidisciplinarios en sucursales de alta relevancia tecnológica en Santiago. 
              Esta etapa consolidó mis capacidades de <strong>gestión operativa, resolución de problemas críticos y adaptabilidad</strong>, 
              habilidades transversales que hoy aplico en el análisis y desarrollo de software.
            </p>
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