import Link from "next/link";
import { PROJECTS } from "../constants/projects";
import TechList from "./TechList";

export default function ProjectsList() {
  return (
    <div>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => (
          <li
            key={project.slug}
            className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl hover:border-slate-300 dark:hover:border-white/25 hover:border-l-blue-500 transition-all duration-300 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 flex flex-col gap-4"
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              <Link
                href={`/proyectos/${project.slug}`}
                className="hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              >
                {project.title}
              </Link>
            </h3>
            <TechList tags={project.tags} className="mt-auto" />
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-2 min-h-10 bg-blue-500 text-white px-7 py-3 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-600 hover:shadow-[4px_4px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
        >
          Ver todos los proyectos
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
