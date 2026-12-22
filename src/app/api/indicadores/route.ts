import { responderError } from "@/lib/chatbot/servidor";
import { obtenerIndicadores } from "@/lib/indicadores";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const datos = await obtenerIndicadores();
  if (!datos) return responderError("Indicadores no disponibles", 503);
  return Response.json(datos, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
