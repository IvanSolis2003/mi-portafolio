"use client";

import { useMemo, useState } from "react";
import { PROJECTS, ProjectCategory } from "src/constants/projects";
import ProjectCard from "src/components/ProjectCard";
import CardAnimated from "src/components/CardAnimated";

const FILTERS: ("Todos" | ProjectCategory)[] = ["Todos", "E-commerce", "Sistemas", "Web", "Automatización"];

export default function ProjectsSection() {
  const [active, setActive] = useState<"Todos" | ProjectCategory>("Todos");

  const filtered = useMemo(
    () => (active === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === active)),
    [active]
  );

  return (
    <div>
      {/* Chips de filtro */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {FILTERS.map((filter) => {
          const isActive = active === filter;
          const count = filter === "Todos" ? PROJECTS.length : PROJECTS.filter((p) => p.category === filter).length;
          return (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`inline-flex items-center gap-1.5 min-h-10 px-4 py-2 rounded-none text-sm font-bold border transition-all duration-200 ${
                isActive
                  ? "bg-blue-500 text-white border-blue-500 shadow-[2px_2px_0px_rgb(29,78,216)]"
                  : "bg-transparent text-slate-600 dark:text-slate-300 border-slate-300 dark:border-white/20 hover:border-blue-500 hover:text-blue-500 dark:hover:text-blue-400"
              }`}
            >
              {filter}
              <span className={`text-[10px] ${isActive ? "text-blue-100" : "text-slate-400 dark:text-slate-500"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      {/* Grid de proyectos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((project, index) => (
          <div key={project.slug} id={project.slug} className="scroll-mt-24">
            <CardAnimated index={index}>
              <ProjectCard project={project} />
            </CardAnimated>
          </div>
        ))}
      </div>
    </div>
  );
}
