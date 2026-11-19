"use client";

import Image from "next/image";
import Link from "next/link";
import { Project } from "../constants/projects";
import TechList from "./TechList";

export default function ProjectCard({ project }: { project: Project }) {
  const rutaDetalle = `/proyectos/${project.slug}`;

  return (
    <div className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl hover:border-slate-300 dark:hover:border-white/25 hover:border-l-blue-500 transition-all duration-300 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl flex flex-col h-full overflow-hidden">
      {project.image && (
        <Link
          href={rutaDetalle}
          aria-label={`Ver detalle de ${project.title}`}
          className="w-full h-48 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 relative group overflow-hidden block"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          />
        </Link>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <span className="text-[11px] font-bold uppercase tracking-wider text-blue-500 mb-2">{project.category}</span>
        <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
          <Link href={rutaDetalle} className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="text-slate-600 dark:text-slate-300 mb-5 text-sm leading-relaxed line-clamp-4">
          {project.description}
        </p>

        <TechList tags={project.tags} className="mb-6 mt-auto" />

        <div className="flex flex-wrap gap-3">
          <Link
            href={rutaDetalle}
            className="inline-flex items-center gap-1.5 min-h-10 text-xs bg-blue-500 text-white px-4 py-1.5 rounded-none font-bold border border-blue-500 shadow-[2px_2px_0px_rgb(29,78,216)] hover:bg-blue-600 hover:shadow-[3px_3px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
          >
            Ver detalle
          </Link>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-10 text-xs bg-transparent text-blue-500 px-4 py-1.5 rounded-none font-bold border border-blue-500 shadow-[2px_2px_0px_rgb(59,130,246)] hover:shadow-[3px_3px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgb(59,130,246)] active:translate-x-px active:translate-y-px transition-all duration-200"
            >
              Ver Proyecto
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
