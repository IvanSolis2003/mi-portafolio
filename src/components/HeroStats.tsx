"use client";

import { PROYECTOS_DESPLEGADOS } from "@/constants/projects";
import { ANIOS_LIDERANDO_EQUIPOS, CONTACTO, TECNOLOGIAS_DESTACADAS } from "@/constants/portfolio";
import { useContribucionesUltimoAno } from "@/lib/githubContributions";

export default function HeroStats() {
  const contribuciones = useContribucionesUltimoAno(CONTACTO.usuarioGithub);

  const metricas = [
    { num: `+${PROYECTOS_DESPLEGADOS}`, label: "Proyectos desplegados" },
    { num: `${TECNOLOGIAS_DESTACADAS}+`, label: "Tecnologías" },
    { num: `${ANIOS_LIDERANDO_EQUIPOS}`, label: "Años liderando equipos" },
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
