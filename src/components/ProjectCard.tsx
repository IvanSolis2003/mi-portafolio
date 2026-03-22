import { Project } from "../constants/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="border border-slate-200 dark:border-white/15 rounded-2xl hover:shadow-2xl hover:border-blue-500/30 hover:shadow-blue-900/20 transition-all duration-300 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl flex flex-col h-full overflow-hidden">
      {project.image && (
        <div className="w-full h-48 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 relative group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{project.title}</h3>
        <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed">
          {project.description}
        </p>

        {(project.problem || project.solution) && (
          <div className="mb-6 space-y-4 bg-slate-50 dark:bg-white/5 p-4 rounded-xl border border-slate-200 dark:border-white/5 flex-grow">
            {project.problem && (
              <div>
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Problemática</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{project.problem}</p>
              </div>
            )}
            {project.solution && (
              <div>
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">Solución</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{project.solution}</p>
              </div>
            )}
          </div>
        )}

        {project.testCredentials && (
          <div className="mb-6 bg-emerald-500/10 border border-emerald-400/20 rounded-xl p-4">
            <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">🔑 Credenciales de Prueba</h4>
            <div className="space-y-1 text-sm">
              <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Usuario:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-300">{project.testCredentials.user}</code></p>
              <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Clave:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-300">{project.testCredentials.password}</code></p>
              <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Rol:</span> <span className="text-emerald-600 dark:text-emerald-300 font-medium">{project.testCredentials.role}</span></p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-[10px] font-bold uppercase rounded-md border border-slate-200 dark:border-white/10">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              className="text-xs bg-blue-600/90 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/50 border border-blue-400/30"
            >
              Ver Proyecto
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              className="text-xs border border-slate-300 dark:border-white/20 bg-slate-50 dark:bg-white/5 px-4 py-2 rounded-lg font-bold hover:bg-slate-100 dark:hover:bg-white/10 text-slate-700 dark:text-white transition-colors"
            >
              Código GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
