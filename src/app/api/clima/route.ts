import { responderError } from "@/lib/chatbot/servidor";
import { normalizarClima, ubicacionDe } from "@/lib/clima";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TIEMPO_MAXIMO_MS = 6000;
const REVALIDAR_SEGUNDOS = 1800;

export async function GET(request: Request) {
  const ubicacion = ubicacionDe(request.headers);
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: String(ubicacion.latitud),
    longitude: String(ubicacion.longitud),
    current: "temperature_2m,weather_code",
    timezone: "auto",
  }).toString();

  try {
    const respuesta = await fetch(url, {
      signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
      next: { revalidate: REVALIDAR_SEGUNDOS },
    });
    if (!respuesta.ok) throw new Error(`estado ${respuesta.status}`);
    const clima = normalizarClima(await respuesta.json(), ubicacion.ciudad);
    if (!clima) throw new Error("respuesta sin datos");
    return Response.json(clima, { headers: { "Cache-Control": "private, max-age=900" } });
  } catch (error) {
    console.error("Clima: no se pudo consultar Open-Meteo:", error instanceof Error ? error.message : "error desconocido");
    return responderError("Clima no disponible", 503);
  }
}
