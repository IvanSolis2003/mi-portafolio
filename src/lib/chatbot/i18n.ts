import { useSyncExternalStore } from "react";

export type Idioma = "es" | "en";

const ES = {
  idioma: "es" as Idioma,
  titulo: "Asistente de Iván",
  subtitulo: "Asistente IA · responde al instante",
  lanzador: "Pregúntale a Iván",
  whatsappFlotante: "Contactar por WhatsApp",
  burbuja: "¿Buscas a alguien con Next.js + n8n? Pregúntame 👋",
  cerrarBurbuja: "Cerrar aviso",
  nuevaConversacion: "Nueva conversación",
  cerrarChat: "Cerrar chat",
  cerrar: "Cerrar",
  prefijoVisitante: "Tú: ",
  prefijoAsistente: "Asistente: ",
  bienvenida: "¡Hola! Pregúntame sobre la experiencia, proyectos o stack de Iván.",
  preguntasIniciales: [
    "¿Qué stack usa?",
    "¿Cómo está hecho este bot?",
    "Cuéntame de IAsocial",
    "Quiero contactarlo para un proyecto",
  ],
  preguntasSugeridas: "Preguntas sugeridas",
  escribiendo: "Escribiendo…",
  nuevoMensaje: "Nuevo mensaje",
  etiquetaEntrada: "Escribe tu pregunta",
  marcador: "Escribe tu pregunta...",
  enviar: "Enviar",
  pie: "Asistente con IA · puede equivocarse · Las conversaciones se guardan 90 días para mejorarlo",
  verProyecto: "Ver proyecto",
  demo: "Demo",
  whatsapp: "WhatsApp",
  email: "Email",
  descargarCv: "Descargar CV",
  dejarDatos: "Dejar mis datos",
  datosEnviados: "✓ Datos enviados",
  contactoListo: (email: string) => `¡Listo! Iván te escribirá pronto a ${email}`,
  formulario: {
    campos: { nombre: "Nombre", email: "Email", motivo: "¿En qué te puede ayudar Iván?" },
    errores: {
      nombre: "Escribe tu nombre (2 a 80 caracteres).",
      email: "Escribe un email válido.",
      motivo: "Cuenta un poco más: entre 10 y 500 caracteres.",
    },
    enviar: "Enviar mis datos",
    enviando: "Enviando…",
    cancelar: "Cancelar",
    privacidad: "Tus datos se usan solo para que Iván te responda.",
    fallo: "No se pudieron enviar tus datos. Puedes escribirle directamente:",
  },
  copiar: "Copiar respuesta",
  copiado: "Copiado",
  votoPositivo: "Respuesta útil",
  votoNegativo: "Respuesta poco útil",
  errores: {
    limite: "Has enviado muchos mensajes. Intenta de nuevo en unos minutos.",
    region: "El asistente no está disponible en tu región. Puedes escribirle directamente a Iván.",
    noDisponible: "El asistente no está disponible ahora.",
  },
};

export type Textos = typeof ES;

const EN: Textos = {
  idioma: "en",
  titulo: "Iván's assistant",
  subtitulo: "AI assistant · replies instantly",
  lanzador: "Ask about Iván",
  whatsappFlotante: "Contact on WhatsApp",
  burbuja: "Looking for someone with Next.js + n8n? Ask me 👋",
  cerrarBurbuja: "Dismiss",
  nuevaConversacion: "New conversation",
  cerrarChat: "Close chat",
  cerrar: "Close",
  prefijoVisitante: "You: ",
  prefijoAsistente: "Assistant: ",
  bienvenida: "Hi! Ask me about Iván's experience, projects or stack.",
  preguntasIniciales: ["What's his stack?", "How is this bot built?", "Tell me about IAsocial", "I want to hire him"],
  preguntasSugeridas: "Suggested questions",
  escribiendo: "Typing…",
  nuevoMensaje: "New message",
  etiquetaEntrada: "Type your question",
  marcador: "Type your question...",
  enviar: "Send",
  pie: "AI assistant · it can be wrong · Conversations are stored for 90 days to improve it",
  verProyecto: "View project",
  demo: "Demo",
  whatsapp: "WhatsApp",
  email: "Email",
  descargarCv: "Download CV",
  dejarDatos: "Leave my details",
  datosEnviados: "✓ Details sent",
  contactoListo: (email: string) => `Done! Iván will write to you soon at ${email}`,
  formulario: {
    campos: { nombre: "Name", email: "Email", motivo: "How can Iván help you?" },
    errores: {
      nombre: "Enter your name (2 to 80 characters).",
      email: "Enter a valid email.",
      motivo: "Tell a bit more: between 10 and 500 characters.",
    },
    enviar: "Send my details",
    enviando: "Sending…",
    cancelar: "Cancel",
    privacidad: "Your details are only used so Iván can reply to you.",
    fallo: "Your details could not be sent. You can contact him directly:",
  },
  copiar: "Copy answer",
  copiado: "Copied",
  votoPositivo: "Helpful answer",
  votoNegativo: "Unhelpful answer",
  errores: {
    limite: "Too many messages. Please try again in a few minutes.",
    region: "The assistant isn't available in your region. You can contact Iván directly.",
    noDisponible: "The assistant is unavailable right now.",
  },
};

export const TEXTOS: Record<Idioma, Textos> = { es: ES, en: EN };

export function idiomaDe(lenguaje: string | undefined): Idioma {
  return lenguaje?.toLowerCase().startsWith("en") ? "en" : "es";
}

function suscribir(avisar: () => void) {
  window.addEventListener("languagechange", avisar);
  return () => window.removeEventListener("languagechange", avisar);
}

export function useTextos(): Textos {
  const idioma = useSyncExternalStore<Idioma>(
    suscribir,
    () => idiomaDe(navigator.language),
    () => "es"
  );
  return TEXTOS[idioma];
}
