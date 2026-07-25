"use client";

import Image from "next/image";
import { Project } from "../constants/projects";
import { TECH_ICONS } from "../constants/tech-icons";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl hover:border-slate-300 dark:hover:border-white/25 hover:border-l-blue-500 transition-all duration-300 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl flex flex-col h-full overflow-hidden">
      {project.image && (
        <div className="w-full h-48 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 relative group overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">{project.title}</h3>
        <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed">
          {project.description}
        </p>

        {(project.problem || project.solution) && (
          <div className="mb-6 space-y-4 bg-slate-50 dark:bg-white/5 p-4 rounded-none border border-slate-200 dark:border-white/5 flex-grow">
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
          <div className="mb-6 bg-transparent border border-emerald-400/20 rounded-none p-4">
            <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">🔑 Credenciales de Prueba</h4>
            <div className="space-y-1 text-sm">
              <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Usuario:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-300">{project.testCredentials.user}</code></p>
              <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Clave:</span> <code className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded text-emerald-600 dark:text-emerald-300">{project.testCredentials.password}</code></p>
              <p className="text-slate-600 dark:text-slate-300"><span className="text-slate-500 dark:text-slate-400 font-medium">Rol:</span> <span className="text-emerald-600 dark:text-emerald-300 font-medium">{project.testCredentials.role}</span></p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {project.tags.map((tag) => {
            const Icon = TECH_ICONS[tag];
            return (
              <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-transparent text-slate-700 dark:text-slate-200 text-[10px] font-bold uppercase rounded-none border border-current opacity-50 hover:opacity-80 transition-opacity">
                {Icon && <Icon className="w-3 h-3" />}
                {tag}
              </span>
            );
          })}
        </div>

        <div className="flex gap-3">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs bg-transparent text-blue-500 px-3 py-1.5 rounded-none font-bold border border-blue-500 shadow-[2px_2px_0px_rgb(59,130,246)] hover:shadow-[3px_3px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgb(59,130,246)] active:translate-x-px active:translate-y-px transition-all duration-200"
            >
              Ver Proyecto
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs border border-slate-400 dark:border-white/30 bg-transparent px-3 py-1.5 rounded-none font-bold text-slate-700 dark:text-white shadow-[2px_2px_0px_rgba(148,163,184,0.5)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:shadow-[3px_3px_0px_rgba(148,163,184,0.5)] dark:hover:shadow-[3px_3px_0px_rgba(255,255,255,0.2)] hover:drop-shadow-[0_0_6px_rgba(148,163,184,0.4)] active:shadow-[1px_1px_0px_rgba(148,163,184,0.5)] dark:active:shadow-[1px_1px_0px_rgba(255,255,255,0.2)] active:translate-x-px active:translate-y-px transition-all duration-200"
            >
              Código GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
