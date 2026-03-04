import { Project } from "../constants/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="border border-slate-200 rounded-2xl hover:shadow-xl transition-all bg-white flex flex-col h-full overflow-hidden">
      {project.image && (
        <div className="w-full h-48 bg-slate-100 border-b border-slate-200 relative group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-slate-800">{project.title}</h3>
        <p className="text-slate-600 mb-4 text-sm leading-relaxed">
          {project.description}
        </p>

        {(project.problem || project.solution) && (
          <div className="mb-6 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100 flex-grow">
            {project.problem && (
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Problemática</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{project.problem}</p>
              </div>
            )}
            {project.solution && (
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Solución</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{project.solution}</p>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-md">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              className="text-xs bg-blue-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              Ver Proyecto
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              className="text-xs border border-slate-200 px-4 py-2 rounded-lg font-bold hover:bg-slate-50 transition-colors"
            >
              Código GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}