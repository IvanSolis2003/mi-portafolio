import { crearLimitador, REGLAS_VOTO } from "@/lib/chatbot/limite";
import { ERROR_LIMITE, ERROR_ORIGEN, ERROR_SOLICITUD } from "@/lib/chatbot/mensajes";
import { ipDe, leerCuerpo, origenPermitido, reenviarAN8n, responderError } from "@/lib/chatbot/servidor";
import { validarVoto } from "@/lib/chatbot/validacion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const permitir = crearLimitador(REGLAS_VOTO);

export async function POST(request: Request) {
  if (!origenPermitido(request)) return responderError(ERROR_ORIGEN, 403);

  const voto = validarVoto(await leerCuerpo(request));
  if (!voto) return responderError(ERROR_SOLICITUD, 400);

  if (!permitir(ipDe(request))) return responderError(ERROR_LIMITE, 429);

  await reenviarAN8n(process.env.N8N_FEEDBACK_WEBHOOK_URL, voto, { etiqueta: "Voto", tiempoMaximoMs: 8000 });
  return new Response(null, { status: 204 });
}
