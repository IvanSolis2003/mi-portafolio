import { PROJECTS } from "@/constants/projects";
import { ANIOS_LIDERANDO_EQUIPOS } from "@/constants/portfolio";

export default function HeroStats() {
  return (
    <div className="mt-6 md:mt-10 border-t border-slate-200 dark:border-white/15 pt-5 grid grid-cols-2 md:grid-cols-3 gap-4">
      <div className="min-w-0">
        <span className="block text-2xl md:text-3xl font-extrabold text-blue-700 dark:text-blue-400">{PROJECTS.length}</span>
        <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Proyectos en catálogo</span>
      </div>
      <div className="min-w-0 border-l border-slate-200 dark:border-white/15 pl-4">
        <span className="block text-2xl md:text-3xl font-extrabold text-blue-700 dark:text-blue-400">{ANIOS_LIDERANDO_EQUIPOS} años</span>
        <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Liderando equipos</span>
      </div>
      <div className="min-w-0 col-span-2 border-t md:border-t-0 md:border-l border-slate-200 dark:border-white/15 pt-3 md:pt-0 md:pl-4 md:col-span-1">
        <span className="block text-lg md:text-2xl font-extrabold text-blue-700 dark:text-blue-400">Full Stack · Cloud · IA</span>
        <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">Desarrollo orientado a procesos reales</span>
      </div>
    </div>
  );
}
