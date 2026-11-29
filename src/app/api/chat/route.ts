import { PROJECTS } from "@/constants/projects";
import { crearLimitador, REGLAS_CHAT } from "@/lib/chatbot/limite";
import {
  ERROR_LIMITE,
  ERROR_NO_DISPONIBLE,
  ERROR_ORIGEN,
  ERROR_REGION,
  ERROR_SOLICITUD,
} from "@/lib/chatbot/mensajes";
import { regionDisponible } from "@/lib/chatbot/region";
import { normalizarRespuesta } from "@/lib/chatbot/respuesta";
import { ipDe, leerCuerpo, origenPermitido, reenviarAN8n, responderError } from "@/lib/chatbot/servidor";
import { validarSolicitud } from "@/lib/chatbot/validacion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 40;

const TIEMPO_MAXIMO_MS = 30000;
const SLUGS = new Set(PROJECTS.map((proyecto) => proyecto.slug));

const permitir = crearLimitador(REGLAS_CHAT);

export async function POST(request: Request) {
  if (!origenPermitido(request)) return responderError(ERROR_ORIGEN, 403);
  if (!regionDisponible(request)) return responderError(ERROR_REGION, 451);

  const solicitud = validarSolicitud(await leerCuerpo(request));
  if (!solicitud) return responderError(ERROR_SOLICITUD, 400);

  if (!permitir(ipDe(request))) return responderError(ERROR_LIMITE, 429);

  const messageId = crypto.randomUUID();
  const resultado = await reenviarAN8n(
    process.env.N8N_CHAT_WEBHOOK_URL,
    { ...solicitud, messageId },
    { etiqueta: "Chat", tiempoMaximoMs: TIEMPO_MAXIMO_MS }
  );

  if (resultado?.estado === 200) {
    const respuesta = normalizarRespuesta(resultado.datos, messageId, (slug) => SLUGS.has(slug));
    if (respuesta) return Response.json(respuesta);
    console.error("Chat: n8n respondió sin texto");
  }
  if (resultado?.estado === 400) {
    const error = (resultado.datos as { error?: unknown } | null)?.error;
    return responderError(typeof error === "string" ? error : ERROR_SOLICITUD, 400);
  }
  return responderError(ERROR_NO_DISPONIBLE, 503);
}
