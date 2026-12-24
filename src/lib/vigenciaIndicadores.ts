import type { IndicadorChile } from "./indicadores";

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const CODIGOS_MENSUALES = new Set(["utm", "ipc"]);
const PATRON_FECHA = /^(\d{4})-(\d{2})-(\d{2})/;

export interface VigenciaIndicadores {
  rotulo: string | null;
  fechas: Record<string, string>;
}

function partesDe(vigencia: string): { dia: number; mes: string } | null {
  const coincidencia = PATRON_FECHA.exec(vigencia);
  const mes = coincidencia ? MESES[Number(coincidencia[2]) - 1] : undefined;
  return coincidencia && mes ? { dia: Number(coincidencia[3]), mes } : null;
}

export function fechaCorta(vigencia: string): string | null {
  const partes = partesDe(vigencia);
  return partes ? `${partes.dia} ${partes.mes}` : null;
}

export function mesCorto(vigencia: string): string | null {
  return partesDe(vigencia)?.mes ?? null;
}

export function describirVigencias(indicadores: IndicadorChile[]): VigenciaIndicadores {
  const diarios = indicadores.filter((indicador) => !CODIGOS_MENSUALES.has(indicador.codigo));
  const fechasDiarias = new Set(diarios.map((indicador) => fechaCorta(indicador.vigencia)));
  const unificadas = fechasDiarias.size === 1;
  const fechas: Record<string, string> = {};

  for (const indicador of indicadores) {
    const texto = CODIGOS_MENSUALES.has(indicador.codigo) ? mesCorto(indicador.vigencia) : unificadas ? null : fechaCorta(indicador.vigencia);
    if (texto) fechas[indicador.codigo] = texto;
  }

  return { rotulo: unificadas ? [...fechasDiarias][0] : null, fechas };
}
