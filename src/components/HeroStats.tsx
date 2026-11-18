"use client";

import { PROYECTOS_DESPLEGADOS } from "@/constants/projects";
import { TOTAL_TECNOLOGIAS } from "@/constants/tech";
import { useContribucionesUltimoAno } from "@/lib/githubContributions";

const AÑOS_LIDERANDO_EQUIPOS = 12;
const USUARIO_GITHUB = "IvanSolis2003";

export default function HeroStats() {
  const contribuciones = useContribucionesUltimoAno(USUARIO_GITHUB);
  const tecnologias = Math.floor((TOTAL_TECNOLOGIAS - 1) / 5) * 5;

  const metricas = [
    { num: `+${PROYECTOS_DESPLEGADOS}`, label: "Proyectos desplegados" },
    { num: `${tecnologias}+`, label: "Tecnologías" },
    { num: `${AÑOS_LIDERANDO_EQUIPOS}`, label: "Años liderando equipos" },
    {
      num: contribuciones === null ? "—" : contribuciones.toLocaleString("es-CL"),
      label: "Contribuciones en GitHub (último año)",
    },
  ];

  return (
    <div className="flex flex-wrap gap-x-10 gap-y-6 mb-10">
      {metricas.map((m) => (
        <div key={m.label} className="flex flex-col">
          <span className="text-3xl md:text-4xl font-extrabold text-blue-500 leading-none">{m.num}</span>
          <span className="mt-1.5 text-[11px] md:text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider max-w-[7rem]">{m.label}</span>
        </div>
      ))}
    </div>
  );
}
