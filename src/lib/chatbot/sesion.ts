import type { Accion } from "./respuesta";

export type CodigoError = "limite" | "region" | "noDisponible";

export interface Mensaje {
  rol: "visitante" | "asistente";
  texto: string;
  error?: CodigoError;
  messageId?: string;
  proyectos?: string[];
  sugerencias?: string[];
  accion?: Accion;
  enviadoA?: string;
}

export type Voto = 1 | -1;

const CLAVE_SESION = "chat-ivan:sesion";
const CLAVE_MENSAJES = "chat-ivan:mensajes";
const CLAVE_VOTOS = "chat-ivan:votos";

export type Marca = "contacto" | "abierto" | "burbuja";

function leer(clave: string): string | null {
  try {
    return window.sessionStorage.getItem(clave);
  } catch {
    return null;
  }
}

function guardar(clave: string, valor: string) {
  try {
    window.sessionStorage.setItem(clave, valor);
  } catch {}
}

export function crearSesion(): string {
  const id =
    typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
  guardar(CLAVE_SESION, id);
  return id;
}

export function obtenerSesion(): string {
  return leer(CLAVE_SESION) ?? crearSesion();
}

export function leerMensajes(): Mensaje[] {
  try {
    const datos: unknown = JSON.parse(leer(CLAVE_MENSAJES) ?? "[]");
    if (!Array.isArray(datos)) return [];
    return datos.filter(
      (item): item is Mensaje =>
        (item?.rol === "visitante" || item?.rol === "asistente") && typeof item.texto === "string"
    );
  } catch {
    return [];
  }
}

export function guardarMensajes(mensajes: Mensaje[]) {
  guardar(CLAVE_MENSAJES, JSON.stringify(mensajes));
}

export function leerMarca(marca: Marca): boolean {
  return leer(`chat-ivan:${marca}`) === "1";
}

export function marcar(marca: Marca) {
  guardar(`chat-ivan:${marca}`, "1");
}

export function leerVotos():Record<string, Voto> {
  try {
    const datos: unknown = JSON.parse(leer(CLAVE_VOTOS) ?? "{}");
    return datos && typeof datos === "object" ? (datos as Record<string, Voto>) : {};
  } catch {
    return {};
  }
}

export function guardarVotos(votos: Record<string, Voto>) {
  guardar(CLAVE_VOTOS, JSON.stringify(votos));
}
