"use client";

import { SKILLS } from '@/constants/skills';
import { TECH_ICONS } from '@/constants/tech-icons';

const CATEGORY_COLORS: Record<string, string> = {
  "Lenguajes": "border-l-blue-500",
  "Backend": "border-l-emerald-500",
  "Frontend": "border-l-violet-500",
  "Bases de Datos": "border-l-amber-500",
  "Herramientas & DevOps": "border-l-cyan-500",
  "Metodologías": "border-l-rose-500",
};

const CATEGORY_TEXT_COLORS: Record<string, string> = {
  "Lenguajes": "text-blue-600 dark:text-blue-400",
  "Backend": "text-emerald-600 dark:text-emerald-400",
  "Frontend": "text-violet-600 dark:text-violet-400",
  "Bases de Datos": "text-amber-600 dark:text-amber-400",
  "Herramientas & DevOps": "text-cyan-600 dark:text-cyan-400",
  "Metodologías": "text-rose-600 dark:text-rose-400",
};

export default function SkillSection() {
  return (
    <section className="mt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((group) => (
          <div
            key={group.category}
            className={`bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 rounded-none rounded-r-xl border border-slate-200 dark:border-white/15 border-l-[3px] ${CATEGORY_COLORS[group.category] || "border-l-blue-500"} hover:border-slate-300 dark:hover:border-white/25 transition-all duration-300`}
          >
            <h3 className={`font-bold ${CATEGORY_TEXT_COLORS[group.category] || "text-blue-600 dark:text-blue-400"} text-sm uppercase tracking-wider mb-4`}>
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => {
                const Icon = TECH_ICONS[skill.name];
                return (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 bg-transparent text-slate-700 dark:text-slate-100 px-2.5 py-1 rounded-none text-xs border border-current opacity-50 font-medium cursor-default hover:opacity-80 transition-opacity"
                  >
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
