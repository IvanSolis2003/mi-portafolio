import { buildPerfil } from "@/lib/chatbot/perfil";

export const revalidate = 3600;

export async function GET() {
  const fecha = new Date();
  const perfil = await buildPerfil(fecha);
  return Response.json({ perfil, actualizado: fecha.toISOString(), caracteres: perfil.length });
}
