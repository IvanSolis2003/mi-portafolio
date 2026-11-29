import { CONTACTO } from "@/constants/contacto";
import { crearLimitador, REGLAS_CONTACTO } from "@/lib/chatbot/limite";
import { ERROR_CONTACTO, ERROR_LIMITE, ERROR_NO_DISPONIBLE, ERROR_ORIGEN } from "@/lib/chatbot/mensajes";
import { ipDe, leerCuerpo, origenPermitido, reenviarAN8n, responderError } from "@/lib/chatbot/servidor";
import { Contacto, validarContacto } from "@/lib/chatbot/validacion";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const SITIO = "https://dev.iasmtech.com";

const permitir = crearLimitador(REGLAS_CONTACTO);

async function enviarPorFormulario({ nombre, email, motivo }: Contacto): Promise<boolean> {
  try {
    const respuesta = await fetch(CONTACTO.formulario, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: SITIO,
        Referer: `${SITIO}/`,
      },
      body: JSON.stringify({
        name: nombre,
        email,
        message: motivo,
        _subject: "Nuevo contacto desde el chatbot del portafolio",
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    if (!respuesta.ok) console.error(`Contacto: el formulario respondió con estado ${respuesta.status}`);
    return respuesta.ok;
  } catch (error) {
    console.error("Contacto: no se pudo usar el formulario:", error instanceof Error ? error.name : "error desconocido");
    return false;
  }
}

export async function POST(request: Request) {
  if (!origenPermitido(request)) return responderError(ERROR_ORIGEN, 403);

  const cuerpo = await leerCuerpo(request);
  if ((cuerpo as { website?: unknown } | null)?.website) return Response.json({ ok: true });

  const contacto = validarContacto(cuerpo);
  if (!contacto) return responderError(ERROR_CONTACTO, 400);

  if (!permitir(ipDe(request))) return responderError(ERROR_LIMITE, 429);

  const [porCorreo, aviso] = await Promise.all([
    enviarPorFormulario(contacto),
    reenviarAN8n(process.env.N8N_CONTACT_WEBHOOK_URL, contacto, { etiqueta: "Contacto", tiempoMaximoMs: 15000 }),
  ]);

  if (porCorreo || aviso?.estado === 200) return Response.json({ ok: true });
  return responderError(ERROR_NO_DISPONIBLE, 503);
}
