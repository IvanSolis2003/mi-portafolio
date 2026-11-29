"use client";

import { useSyncExternalStore } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";
import { useContribucionesUltimoAno } from "@/lib/githubContributions";
import { DESTACADOS } from "@/constants/destacados";

const calendarTheme = {
  light: ["#e2e8f0", "#bfdbfe", "#60a5fa", "#3b82f6", "#1d4ed8"],
  dark: ["#1e293b", "#1e3a8a", "#2563eb", "#3b82f6", "#60a5fa"],
};

export default function GithubActivity({ username = "IvanSolis2003" }: { username?: string }) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const colorScheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  const contribuciones = useContribucionesUltimoAno(username);
  const masDe = contribuciones === null ? "—" : `+${(Math.floor(contribuciones / 1000) * 1000).toString()}`;

  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6">
      <div className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 md:p-8 flex flex-col justify-between gap-6">
        <div>
          <span className="block text-5xl md:text-6xl font-extrabold text-blue-500 leading-none">{masDe}</span>
          <span className="mt-3 block text-slate-600 dark:text-slate-300 text-lg">contribuciones en el último año</span>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center self-start min-h-10 px-5 text-sm font-bold bg-transparent text-slate-800 dark:text-white border border-slate-300 dark:border-white/20 shadow-[2px_2px_0px_rgba(148,163,184,0.5)] dark:shadow-[2px_2px_0px_rgba(255,255,255,0.2)] hover:shadow-[3px_3px_0px_rgba(148,163,184,0.5)] dark:hover:shadow-[3px_3px_0px_rgba(255,255,255,0.2)] active:translate-x-px active:translate-y-px transition-all duration-200"
        >
          Ver perfil
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {DESTACADOS.map((d) => (
          <a
            key={d.nombre}
            href={d.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex flex-col gap-3 border rounded-xl p-5 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 ${
              d.n8n
                ? "border-[#EA4B71]/60 shadow-[0_0_18px_rgba(234,75,113,0.18)] hover:border-[#EA4B71]"
                : "border-slate-200 dark:border-white/15 hover:border-blue-500/60"
            }`}
          >
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">{d.nombre}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-grow">{d.descripcion}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              <span className={d.n8n ? "text-[#EA4B71]" : "text-blue-500"} aria-hidden="true">● </span>
              {d.meta.join(" · ")}
            </p>
          </a>
        ))}
      </div>
    </div>

    <div className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 overflow-x-auto">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Contribuciones del último año
        </h3>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-10 text-xs font-medium text-blue-600 dark:text-blue-400 hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] transition-all"
        >
          Ver perfil →
        </a>
      </div>

      <div className="text-slate-700 dark:text-slate-300 min-h-[140px]">
        {mounted && (
          <GitHubCalendar
            username={username}
            colorScheme={colorScheme}
            theme={calendarTheme}
            fontSize={12}
            blockSize={11}
            blockMargin={4}
            errorMessage="No se pudo cargar la actividad de GitHub. Revisa el perfil directamente."
          />
        )}
      </div>
    </div>
    </>
  );
}
