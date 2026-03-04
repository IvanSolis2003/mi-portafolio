import { Project } from "../constants/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="border border-white/10 rounded-2xl hover:shadow-2xl transition-all bg-white/5 backdrop-blur-md flex flex-col h-full overflow-hidden">
      {project.image && (
        <div className="w-full h-48 bg-slate-900 border-b border-white/10 relative group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
        <p className="text-slate-300 mb-4 text-sm leading-relaxed">
          {project.description}
        </p>

        {(project.problem || project.solution) && (
          <div className="mb-6 space-y-4 bg-white/5 p-4 rounded-xl border border-white/5 flex-grow">
            {project.problem && (
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Problemática</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{project.problem}</p>
              </div>
            )}
            {project.solution && (
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Solución</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{project.solution}</p>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-white/10 text-slate-200 text-[10px] font-bold uppercase rounded-md border border-white/10">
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
              className="text-xs border border-white/20 bg-white/5 px-4 py-2 rounded-lg font-bold hover:bg-white/10 text-white transition-colors"
            >
              Código GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}