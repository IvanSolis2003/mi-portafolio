"use client";

import { useEffect, useState } from "react";
import { TbCloud, TbCloudFog, TbCloudRain, TbCloudStorm, TbMapPin, TbPlayerPause, TbPlayerPlay, TbSnowflake, TbSun } from "react-icons/tb";
import type { IconType } from "react-icons";
import type { Clima, IconoClima } from "@/lib/clima";
import type { DatosIndicadores } from "@/lib/indicadores";

const ICONOS: Record<IconoClima, IconType> = {
  sol: TbSun,
  nube: TbCloud,
  lluvia: TbCloudRain,
  nieve: TbSnowflake,
  tormenta: TbCloudStorm,
  niebla: TbCloudFog,
};

const REPETICIONES = 6;
const formatoFecha = new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "UTC" });

async function pedir<T>(ruta: string): Promise<T | null> {
  try {
    const respuesta = await fetch(ruta);
    return respuesta.ok ? ((await respuesta.json()) as T) : null;
  } catch {
    return null;
  }
}

function ItemClima({ clima }: { clima: Clima }) {
  const Icono = ICONOS[clima.icono];
  return (
    <li className="flex shrink-0 items-center gap-2 whitespace-nowrap">
      <TbMapPin aria-hidden="true" className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
      <span className="text-slate-600 dark:text-slate-300">{clima.ciudad}</span>
      <Icono aria-hidden="true" className="h-5 w-5 text-blue-700 dark:text-blue-400" />
      <strong className="text-slate-900 dark:text-white">{clima.temperatura} °C</strong>
      <span className="text-slate-600 dark:text-slate-300">{clima.descripcion}</span>
    </li>
  );
}

export default function FranjaIndicadores() {
  const [indicadores, setIndicadores] = useState<DatosIndicadores | null>(null);
  const [clima, setClima] = useState<Clima | null>(null);
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    let activo = true;
    pedir<DatosIndicadores>("/api/indicadores").then((datos) => activo && setIndicadores(datos));
    pedir<Clima>("/api/clima").then((datos) => activo && setClima(datos));
    return () => {
      activo = false;
    };
  }, []);

  if (!indicadores && !clima) return null;

  return (
    <section aria-label="Indicadores económicos de Chile y clima">
      <div className="franja-indicadores border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl" data-pausado={pausado}>
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="franja-ventana min-w-0 flex-1 overflow-hidden text-sm">
            <div className="franja-pista flex w-max items-center">
              {Array.from({ length: REPETICIONES }, (_, copia) => (
                <ul key={copia} aria-hidden={copia > 0} className="franja-copia flex shrink-0 items-center gap-8 pr-8">
                  {clima && <ItemClima clima={clima} />}
                  {indicadores?.indicadores.map((indicador) => (
                    <li key={indicador.codigo} className="flex shrink-0 items-baseline gap-2 whitespace-nowrap">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">{indicador.etiqueta}</span>
                      <strong className="text-slate-900 dark:text-white">{indicador.valor}</strong>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPausado((estado) => !estado)}
            aria-pressed={pausado}
            aria-label={pausado ? "Reanudar el movimiento de la franja" : "Pausar el movimiento de la franja"}
            className="franja-boton inline-flex h-9 w-9 shrink-0 items-center justify-center border border-slate-300 dark:border-white/20 text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-500 transition-colors"
          >
            {pausado ? <TbPlayerPlay aria-hidden="true" className="h-4 w-4" /> : <TbPlayerPause aria-hidden="true" className="h-4 w-4" />}
          </button>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {indicadores && (
          <>
            Indicadores del{" "}
            <a href="https://www.bcentral.cl" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-700 dark:hover:text-blue-400">Banco Central de Chile</a>
            , consultados con{" "}
            <a href="https://github.com/IvanSolis2003/chile-mcp" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-700 dark:hover:text-blue-400">chile-mcp</a>
            , mi servidor MCP de datos de Chile. Valores al {formatoFecha.format(new Date(indicadores.vigencia))}.{" "}
          </>
        )}
        {clima && (
          <>
            Clima según tu conexión, de{" "}
            <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-700 dark:hover:text-blue-400">Open-Meteo</a>
            .
          </>
        )}
      </p>
    </section>
  );
}
