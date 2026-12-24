"use client";

import Image from "next/image";
import Link from "next/link";
import { Project } from "../constants/projects";
import TechList from "./TechList";

export default function ProjectCard({ project }: { project: Project }) {
  const imagen = project.destacado?.imagen ?? project.image;
  const resumen = project.destacado?.descripcion ?? project.casoEstudio?.resumen ?? project.description;
  const tecnologias = project.destacado?.tecnologias ?? project.tags.slice(0, 4);

  return (
    <div className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl hover:border-slate-300 dark:hover:border-white/25 hover:border-l-blue-500 transition-all duration-300 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl flex flex-col h-full overflow-hidden">
      {imagen && (
        <div className="w-full aspect-[16/9] bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/10 relative group overflow-hidden">
          <Image
            src={imagen}
            alt={project.altImagen ?? project.title}
            fill
            sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1152px) calc(50vw - 48px), 528px"
            className="object-contain group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-slate-400 mb-2">{project.category}</span>
        <h2 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
          <Link href={"/proyectos/" + project.slug} className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
            {project.title}
          </Link>
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed">
          {resumen}
        </p>

        {project.testCredentials && (
          <p className="mb-4 text-xs font-medium text-emerald-700 dark:text-emerald-300">Acceso de prueba disponible en la ficha.</p>
        )}

        <TechList tags={tecnologias} mostrarEtiquetas className="mb-6 mt-auto" />

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1.5 min-h-11 text-sm bg-blue-600 text-white px-4 py-1.5 rounded-none font-bold border border-blue-500 shadow-[2px_2px_0px_rgb(29,78,216)] hover:bg-blue-700 hover:shadow-[3px_3px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
          >
            Ver caso de estudio
          </Link>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-11 text-sm bg-transparent text-blue-700 dark:text-blue-400 px-4 py-1.5 rounded-none font-bold border border-blue-500 shadow-[2px_2px_0px_rgb(59,130,246)] hover:shadow-[3px_3px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgb(59,130,246)] active:translate-x-px active:translate-y-px transition-all duration-200"
            >
              Ver demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
