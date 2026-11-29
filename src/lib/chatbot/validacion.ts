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

export const LIMITES_CONTACTO = {
  nombre: { minimo: 2, maximo: 80 },
  email: { minimo: 6, maximo: 120 },
  motivo: { minimo: 10, maximo: 500 },
};

const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PATRON_MENSAJE = /^[0-9a-f-]{36}$/i;

export type CampoContacto = keyof typeof LIMITES_CONTACTO;

export type DatosContacto = Record<CampoContacto, string>;

export interface Contacto extends DatosContacto {
  sessionId: string;
}

export interface Voto {
  messageId: string;
  rating: 1 | -1;
}

function recortado(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

export function erroresContacto(datos: DatosContacto): CampoContacto[] {
  return (Object.keys(LIMITES_CONTACTO) as CampoContacto[]).filter((campo) => {
    const valor = datos[campo].trim();
    const { minimo, maximo } = LIMITES_CONTACTO[campo];
    if (campo === "email") return valor.length > maximo || !PATRON_EMAIL.test(valor);
    return valor.length < minimo || valor.length > maximo;
  });
}

export function validarContacto(cuerpo: unknown): Contacto | null {
  if (!cuerpo || typeof cuerpo !== "object") return null;
  const campos = cuerpo as Record<string, unknown>;
  const datos = {
    nombre: recortado(campos.nombre),
    email: recortado(campos.email),
    motivo: recortado(campos.motivo),
  };
  if (erroresContacto(datos).length) return null;
  const sesion = recortado(campos.sessionId);
  return { ...datos, sessionId: PATRON_SESION.test(sesion) ? sesion : "" };
}

export function validarVoto(cuerpo: unknown): Voto | null {
  if (!cuerpo || typeof cuerpo !== "object") return null;
  const { messageId, rating } = cuerpo as Record<string, unknown>;
  const id = recortado(messageId);
  if (!PATRON_MENSAJE.test(id) || (rating !== 1 && rating !== -1)) return null;
  return { messageId: id, rating };
}
