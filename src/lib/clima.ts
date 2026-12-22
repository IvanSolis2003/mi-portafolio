export type IconoClima = "sol" | "nube" | "lluvia" | "nieve" | "tormenta" | "niebla";

export interface Clima {
  ciudad: string;
  temperatura: number;
  descripcion: string;
  icono: IconoClima;
}

export interface Ubicacion {
  latitud: number;
  longitud: number;
  ciudad: string;
}

export const UBICACION_POR_DEFECTO: Ubicacion = { latitud: -35.4, longitud: -71.7, ciudad: "Talca" };

const LARGO_MAXIMO_CIUDAD = 60;

function leerCoordenada(valor: string | null, maximo: number): number | null {
  if (!valor) return null;
  const numero = Number(valor);
  return Number.isFinite(numero) && Math.abs(numero) <= maximo ? Math.round(numero * 10) / 10 : null;
}

function leerCiudad(valor: string | null): string | null {
  if (!valor) return null;
  let ciudad = valor;
  try {
    ciudad = decodeURIComponent(valor);
  } catch {
    return null;
  }
  ciudad = ciudad.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, LARGO_MAXIMO_CIUDAD);
  return ciudad || null;
}

export function ubicacionDe(cabeceras: Headers): Ubicacion {
  const latitud = leerCoordenada(cabeceras.get("x-vercel-ip-latitude"), 90);
  const longitud = leerCoordenada(cabeceras.get("x-vercel-ip-longitude"), 180);
  if (latitud === null || longitud === null) return UBICACION_POR_DEFECTO;
  return { latitud, longitud, ciudad: leerCiudad(cabeceras.get("x-vercel-ip-city")) ?? "tu ubicación" };
}

const CONDICIONES: { hasta: number; descripcion: string; icono: IconoClima }[] = [
  { hasta: 0, descripcion: "Despejado", icono: "sol" },
  { hasta: 1, descripcion: "Mayormente despejado", icono: "sol" },
  { hasta: 2, descripcion: "Parcialmente nublado", icono: "nube" },
  { hasta: 3, descripcion: "Nublado", icono: "nube" },
  { hasta: 48, descripcion: "Niebla", icono: "niebla" },
  { hasta: 57, descripcion: "Llovizna", icono: "lluvia" },
  { hasta: 67, descripcion: "Lluvia", icono: "lluvia" },
  { hasta: 77, descripcion: "Nieve", icono: "nieve" },
  { hasta: 82, descripcion: "Chubascos", icono: "lluvia" },
  { hasta: 86, descripcion: "Chubascos de nieve", icono: "nieve" },
  { hasta: 99, descripcion: "Tormenta", icono: "tormenta" },
];

export function condicionDe(codigo: number): { descripcion: string; icono: IconoClima } {
  const condicion = CONDICIONES.find((candidata) => codigo <= candidata.hasta);
  return condicion ? { descripcion: condicion.descripcion, icono: condicion.icono } : { descripcion: "Sin datos", icono: "nube" };
}

export function normalizarClima(datos: unknown, ciudad: string): Clima | null {
  const actual = (datos as { current?: { temperature_2m?: unknown; weather_code?: unknown } } | null)?.current;
  if (typeof actual?.temperature_2m !== "number" || typeof actual.weather_code !== "number") return null;
  const { descripcion, icono } = condicionDe(actual.weather_code);
  return { ciudad, temperatura: Math.round(actual.temperature_2m), descripcion, icono };
}
