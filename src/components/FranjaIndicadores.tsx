"use client";

import { useEffect, useState } from "react";
import { TbCloud, TbCloudFog, TbCloudRain, TbCloudStorm, TbMapPin, TbPlayerPause, TbPlayerPlay, TbSnowflake, TbSun } from "react-icons/tb";
import type { IconType } from "react-icons";
import type { Clima, IconoClima } from "@/lib/clima";
import type { DatosIndicadores } from "@/lib/indicadores";
import { describirVigencias } from "@/lib/vigenciaIndicadores";

const ICONOS: Record<IconoClima, IconType> = {
  sol: TbSun,
  nube: TbCloud,
  lluvia: TbCloudRain,
  nieve: TbSnowflake,
  tormenta: TbCloudStorm,
  niebla: TbCloudFog,
};

const REPETICIONES = 6;

interface Estado {
  indicadores: DatosIndicadores | null;
  clima: Clima | null;
  listo: boolean;
}

async function pedir<T>(ruta: string): Promise<T | null> {
  try {
    const respuesta = await fetch(ruta);
    return respuesta.ok ? ((await respuesta.json()) as T) : null;
  } catch {
    return null;
  }
}

function FilaClima({ clima }: { clima: Clima }) {
  const Icono = ICONOS[clima.icono];
  return (
    <p className="flex min-h-8 items-center gap-2 pt-1 text-sm text-slate-600 dark:text-slate-300">
      <TbMapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
      <span>{clima.ciudad}</span>
      <Icono aria-hidden="true" className="h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400" />
      <strong className="text-slate-900 dark:text-white">{clima.temperatura} °C</strong>
      <span>{clima.descripcion}</span>
    </p>
  );
}

export default function FranjaIndicadores() {
  const [estado, setEstado] = useState<Estado>({ indicadores: null, clima: null, listo: false });
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    let activo = true;
    Promise.all([pedir<DatosIndicadores>("/api/indicadores"), pedir<Clima>("/api/clima")]).then(([indicadores, clima]) => {
      if (activo) setEstado({ indicadores, clima, listo: true });
    });
    return () => {
      activo = false;
    };
  }, []);

  const { indicadores, clima, listo } = estado;
  if (listo && !indicadores && !clima) return null;
  const vigencias = indicadores ? describirVigencias(indicadores.indicadores) : null;

  return (
    <section
      aria-label="Indicadores económicos de Chile y clima"
      data-pausado={pausado}
      className={`franja-indicadores relative z-10 border-b border-slate-200 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-sm ${listo ? "" : "min-h-[4.5rem]"}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {clima && <FilaClima clima={clima} />}
        {indicadores && vigencias && (
          <div className="flex min-h-10 items-center gap-3 pb-1">
            {vigencias.rotulo && (
              <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                <span className="sm:hidden">Al {vigencias.rotulo}</span>
                <span className="hidden sm:inline">Valores al {vigencias.rotulo}</span>
              </span>
            )}
            <div className="franja-ventana min-w-0 flex-1 overflow-hidden text-sm">
              <div className="franja-pista flex w-max items-center">
                {Array.from({ length: REPETICIONES }, (_, copia) => (
                  <ul key={copia} aria-hidden={copia > 0} className="franja-copia flex shrink-0 items-center gap-8 pr-8">
                    {indicadores.indicadores.map((indicador) => (
                      <li key={indicador.codigo} className="flex shrink-0 items-baseline gap-2 whitespace-nowrap">
                        <span className="font-semibold text-blue-700 dark:text-blue-400">{indicador.etiqueta}</span>
                        {vigencias.fechas[indicador.codigo] && (
                          <span className="text-xs text-slate-500 dark:text-slate-400">{vigencias.fechas[indicador.codigo]}</span>
                        )}
                        <strong className="text-slate-900 dark:text-white">{indicador.valor}</strong>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPausado((valor) => !valor)}
              aria-pressed={pausado}
              aria-label={pausado ? "Reanudar el movimiento de los indicadores" : "Pausar el movimiento de los indicadores"}
              className="franja-boton inline-flex h-8 w-8 shrink-0 items-center justify-center border border-slate-300 dark:border-white/20 text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-500 transition-colors"
            >
              {pausado ? <TbPlayerPlay aria-hidden="true" className="h-4 w-4" /> : <TbPlayerPause aria-hidden="true" className="h-4 w-4" />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
