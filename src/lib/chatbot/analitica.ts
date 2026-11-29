export type EventoChat =
  | "chat_open"
  | "chat_message_sent"
  | "chat_project_card_click"
  | "chat_contact_submitted"
  | "chat_feedback";

type ConAnalitica = Window & {
  iasmPulse?: { track: (evento: string, datos?: Record<string, string | number>) => void };
};

export function registrarEvento(evento: EventoChat, datos?: Record<string, string | number>) {
  try {
    (window as ConAnalitica).iasmPulse?.track(evento, datos);
  } catch {}
}
