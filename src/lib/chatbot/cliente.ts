import { normalizarRespuesta } from "./respuesta";
import type { CodigoError, Mensaje, Voto } from "./sesion";
import type { Contacto } from "./validacion";

const ERRORES_POR_ESTADO: Record<number, CodigoError> = { 429: "limite", 451: "region" };

function fallo(error: CodigoError): Mensaje {
  return { rol: "asistente", texto: "", error };
}

function enviarJson(ruta: string, cuerpo: unknown, signal?: AbortSignal) {
  return fetch(ruta, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cuerpo),
    signal,
  });
}

export async function pedirRespuesta(message: string, sessionId: string, signal: AbortSignal): Promise<Mensaje> {
  try {
    const res = await enviarJson("/api/chat", { message, sessionId }, signal);
    if (!res.ok) return fallo(ERRORES_POR_ESTADO[res.status] ?? "noDisponible");
    const datos = await res.json();
    const respuesta = normalizarRespuesta(datos, String(datos?.messageId ?? ""), () => true);
    if (!respuesta) return fallo("noDisponible");
    return {
      rol: "asistente",
      texto: respuesta.reply,
      messageId: respuesta.messageId,
      proyectos: respuesta.projects,
      sugerencias: respuesta.suggestions,
      accion: respuesta.action,
    };
  } catch {
    return fallo("noDisponible");
  }
}

export async function enviarContacto(contacto: Contacto & { website: string }): Promise<boolean> {
  try {
    return (await enviarJson("/api/chat/contact", contacto)).ok;
  } catch {
    return false;
  }
}

export function enviarVoto(messageId: string, rating: Voto) {
  enviarJson("/api/chat/feedback", { messageId, rating }).catch(() => {});
}
