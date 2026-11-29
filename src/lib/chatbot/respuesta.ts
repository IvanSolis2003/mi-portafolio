export const ACCIONES = ["none", "contact", "cv"] as const;

export type Accion = (typeof ACCIONES)[number];

export interface RespuestaChat {
  messageId: string;
  reply: string;
  projects: string[];
  suggestions: string[];
  action: Accion;
}

const MAX_RESPUESTA = 2000;
const MAX_PROYECTOS = 2;
const MAX_SUGERENCIAS = 3;
const MAX_SUGERENCIA = 60;

function textos(valor: unknown): string[] {
  if (!Array.isArray(valor)) return [];
  return valor.flatMap((item) => (typeof item === "string" && item.trim() ? [item.trim()] : []));
}

export function normalizarRespuesta(
  datos: unknown,
  messageId: string,
  esProyecto: (slug: string) => boolean
): RespuestaChat | null {
  if (!datos || typeof datos !== "object") return null;
  const { reply, projects, suggestions, action } = datos as Record<string, unknown>;
  const texto = typeof reply === "string" ? reply.trim().slice(0, MAX_RESPUESTA) : "";
  if (!texto) return null;

  return {
    messageId,
    reply: texto,
    projects: [...new Set(textos(projects))].filter(esProyecto).slice(0, MAX_PROYECTOS),
    suggestions: [...new Set(textos(suggestions))]
      .filter((sugerencia) => sugerencia.length <= MAX_SUGERENCIA)
      .slice(0, MAX_SUGERENCIAS),
    action: ACCIONES.find((accion) => accion === action) ?? "none",
  };
}
