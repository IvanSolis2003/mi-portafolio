export const MAX_CARACTERES = 600;

const PATRON_SESION = /^[a-zA-Z0-9-]{8,64}$/;

export interface SolicitudChat {
  message: string;
  sessionId: string;
}

export function validarSolicitud(cuerpo: unknown): SolicitudChat | null {
  if (!cuerpo || typeof cuerpo !== "object") return null;
  const { message, sessionId } = cuerpo as Record<string, unknown>;
  const mensaje = typeof message === "string" ? message.trim() : "";
  const sesion = typeof sessionId === "string" ? sessionId.trim() : "";
  if (!mensaje || mensaje.length > MAX_CARACTERES || !PATRON_SESION.test(sesion)) return null;
  return { message: mensaje, sessionId: sesion };
}
