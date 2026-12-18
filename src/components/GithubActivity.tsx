"use client";

import { cloneElement, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useContribucionesUltimoAno } from "@/lib/githubContributions";
import { DESTACADOS } from "@/constants/destacados";

const GitHubCalendar = dynamic(
  () => import("react-github-calendar").then((modulo) => modulo.GitHubCalendar),
  { ssr: false }
);

const calendarTheme = {
  light: ["#e2e8f0", "#bfdbfe", "#60a5fa", "#3b82f6", "#1d4ed8"],
  dark: ["#1e293b", "#1e3a8a", "#2563eb", "#3b82f6", "#60a5fa"],
};

const etiquetasCalendario = {
  months: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
  weekdays: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
  totalCount: "{{count}} contribuciones en el último año",
  legend: { less: "Menos", more: "Más" },
};

const formatoNumero = new Intl.NumberFormat("es-CL");
const formatoFecha = new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "UTC" });

export default function GithubActivity({ username = "IvanSolis2003" }: { username?: string }) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const colorScheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  const seccion = useRef<HTMLDivElement>(null);
  const [cerca, setCerca] = useState(false);
  useEffect(() => {
    const elemento = seccion.current;
    if (!elemento) return;
    const observer = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setCerca(true);
        observer.disconnect();
      }
    }, { rootMargin: "400px" });
    observer.observe(elemento);
    return () => observer.disconnect();
  }, []);

  const contribuciones = useContribucionesUltimoAno(username, cerca);
  const total = contribuciones === null ? "—" : formatoNumero.format(contribuciones);

  return (
    <div ref={seccion} className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-5 md:p-8">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-6 items-center">
        <div className="flex flex-col gap-4">
          <div aria-live="polite">
            <span className="block text-4xl md:text-5xl font-extrabold text-blue-700 dark:text-blue-400 leading-none">{total}</span>
            <span className="mt-2 block text-slate-600 dark:text-slate-300 text-sm">contribuciones en el último año</span>
          </div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center self-start min-h-11 px-4 text-sm font-bold bg-transparent text-blue-700 dark:text-blue-400 border border-blue-500 hover:bg-blue-50 dark:hover:bg-white/5 transition-colors"
          >
            Ver perfil de GitHub ↗
          </a>
        </div>
        <div className="min-w-0">
          <div role="region" aria-label="Calendario de contribuciones desplazable" tabIndex={0} className="overflow-x-auto text-slate-700 dark:text-slate-300 min-h-[120px] pb-2">
            <div>
              {mounted && cerca && (
                <GitHubCalendar
                  username={username}
                  className="max-w-none!"
                  colorScheme={colorScheme}
                  theme={calendarTheme}
                  labels={etiquetasCalendario}
                  fontSize={12}
                  blockSize={10}
                  blockMargin={3}
                  showTotalCount={false}
                  showWeekdayLabels={["mon", "wed", "fri"]}
                  renderBlock={(bloque, actividad) => cloneElement(bloque, {},
                    <title>{formatoFecha.format(new Date(actividad.date + "T00:00:00Z")) + " · " + formatoNumero.format(actividad.count) + " " + (actividad.count === 1 ? "contribución" : "contribuciones")}</title>
                  )}
                  errorMessage="No se pudo cargar la actividad de GitHub. Revisa el perfil directamente."
                />
              )}
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 lg:hidden">Desliza el calendario o usa las flechas del teclado para recorrer el año.</p>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-white/15 mt-6 pt-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Proyectos relacionados</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DESTACADOS.map((destacado) => (
            <li key={destacado.nombre}>
              <a
                href={destacado.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-1 min-h-11 h-full rounded-r-lg border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 p-3 hover:border-blue-500 transition-colors"
              >
                <span className="font-semibold text-sm text-slate-900 dark:text-white">{destacado.nombre} <span aria-hidden="true">↗</span></span>
                <span className="text-xs text-slate-600 dark:text-slate-400">{destacado.meta.join(" · ")}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
