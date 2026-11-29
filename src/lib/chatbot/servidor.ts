const ORIGEN_LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

export function responderError(error: string, status: number) {
  return Response.json({ error }, { status });
}

export function origenPermitido(request: Request): boolean {
  const origen = request.headers.get("origin");
  const permitido = process.env.CHAT_ALLOWED_ORIGIN;
  if (permitido && origen === permitido) return true;
  if (process.env.NODE_ENV === "production") return false;
  return !origen || ORIGEN_LOCAL.test(origen);
}

export function ipDe(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconocida";
}

export async function leerCuerpo(request: Request): Promise<unknown> {
  return request.json().catch(() => null);
}

export async function reenviarAN8n(
  url: string | undefined,
  cuerpo: unknown,
  { etiqueta, tiempoMaximoMs }: { etiqueta: string; tiempoMaximoMs: number }
): Promise<{ estado: number; datos: unknown } | null> {
  const secreto = process.env.N8N_CHAT_SECRET;
  if (!url || !secreto) {
    console.error(`${etiqueta}: faltan la URL del webhook o N8N_CHAT_SECRET`);
    return null;
  }
  try {
    const respuesta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Chat-Secret": secreto },
      body: JSON.stringify(cuerpo),
      signal: AbortSignal.timeout(tiempoMaximoMs),
      cache: "no-store",
    });
    if (respuesta.status >= 300) console.error(`${etiqueta}: n8n respondió con estado ${respuesta.status}`);
    return { estado: respuesta.status, datos: await respuesta.json().catch(() => null) };
  } catch (error) {
    console.error(`${etiqueta}: no se pudo contactar a n8n:`, error instanceof Error ? error.name : "error desconocido");
    return null;
  }
}
