const API = "https://github-contributions-api.jogruber.de/v4/";

const TIEMPO_MAXIMO_MS = 8000;

interface Respuesta {
  contributions: { count: number }[];
}

export async function obtenerTotalContribuciones(username: string): Promise<number> {
  const res = await fetch(`${API}${username}?y=last`, { signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS) });
  if (!res.ok) throw new Error("No se pudo cargar la actividad de GitHub");
  const data = (await res.json()) as Respuesta;
  return data.contributions.reduce((total, dia) => total + dia.count, 0);
}
