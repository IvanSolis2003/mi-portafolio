import { crearLimitador, REGLAS_CHAT } from "@/lib/chatbot/limite";
import {
  ERROR_LIMITE,
  ERROR_NO_DISPONIBLE,
  ERROR_ORIGEN,
  ERROR_REGION,
  ERROR_SOLICITUD,
} from "@/lib/chatbot/mensajes";
import { regionDisponible } from "@/lib/chatbot/region";
import { validarSolicitud } from "@/lib/chatbot/validacion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 40;

const TIEMPO_MAXIMO_MS = 30000;
const ORIGEN_LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

const permitir = crearLimitador(REGLAS_CHAT);

function responderError(error: string, status: number) {
  return Response.json({ error }, { status });
}

function origenPermitido(request: Request): boolean {
  const origen = request.headers.get("origin");
  const permitido = process.env.CHAT_ALLOWED_ORIGIN;
  if (permitido && origen === permitido) return true;
  if (process.env.NODE_ENV === "production") return false;
  return !origen || ORIGEN_LOCAL.test(origen);
}

function ipDe(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconocida";
}

export async function POST(request: Request) {
  if (!origenPermitido(request)) return responderError(ERROR_ORIGEN, 403);
  if (!regionDisponible(request)) return responderError(ERROR_REGION, 451);

  const solicitud = validarSolicitud(await request.json().catch(() => null));
  if (!solicitud) return responderError(ERROR_SOLICITUD, 400);

  if (!permitir(ipDe(request))) return responderError(ERROR_LIMITE, 429);

  const url = process.env.N8N_CHAT_WEBHOOK_URL;
  const secreto = process.env.N8N_CHAT_SECRET;
  if (!url || !secreto) {
    console.error("Chat sin configurar: faltan N8N_CHAT_WEBHOOK_URL o N8N_CHAT_SECRET");
    return responderError(ERROR_NO_DISPONIBLE, 503);
  }

  try {
    const respuesta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Chat-Secret": secreto },
      body: JSON.stringify(solicitud),
      signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
      cache: "no-store",
    });
    const datos = await respuesta.json().catch(() => null);

    if (respuesta.status === 200 && typeof datos?.reply === "string" && datos.reply.trim()) {
      return Response.json({ reply: datos.reply });
    }
    if (respuesta.status === 400) {
      return responderError(typeof datos?.error === "string" ? datos.error : ERROR_SOLICITUD, 400);
    }
    console.error(`Chat: respuesta inesperada de n8n (estado ${respuesta.status})`);
  } catch (error) {
    console.error("Chat: no se pudo contactar a n8n:", error instanceof Error ? error.name : "error desconocido");
  }
  return responderError(ERROR_NO_DISPONIBLE, 503);
}
