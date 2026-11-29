const ES = {
  titulo: "Asistente de Iván",
  subtitulo: "En línea · Portafolio y LinkedIn",
  nuevaConversacion: "Nueva conversación",
  cerrarChat: "Cerrar chat",
  cerrar: "Cerrar",
  prefijoVisitante: "Tú: ",
  prefijoAsistente: "Asistente: ",
  bienvenida: "¡Hola! Pregúntame sobre la experiencia, proyectos o stack de Iván.",
  preguntasIniciales: [
    "¿Qué stack usa?",
    "¿Dónde trabaja actualmente?",
    "Cuéntame de IAsocial",
    "Quiero contactarlo para un proyecto",
  ],
  preguntasSugeridas: "Preguntas sugeridas",
  escribiendo: "Escribiendo…",
  nuevoMensaje: "Nuevo mensaje",
  etiquetaEntrada: "Escribe tu pregunta",
  marcador: "Escribe tu pregunta...",
  enviar: "Enviar",
  pie: "Responde con Gemini. No escribas datos personales.",
  verProyecto: "Ver proyecto",
  demo: "Demo",
  whatsapp: "WhatsApp",
  email: "Email",
  descargarCv: "Descargar CV",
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

export function useTextos(): Textos {
  return ES;
}
