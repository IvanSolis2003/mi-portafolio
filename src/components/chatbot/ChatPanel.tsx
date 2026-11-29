"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { ERROR_NO_DISPONIBLE } from "@/lib/chatbot/mensajes";
import { Mensaje, crearSesion, guardarMensajes, leerMensajes, obtenerSesion } from "@/lib/chatbot/sesion";
import { MAX_CARACTERES } from "@/lib/chatbot/validacion";
import AvatarAsistente from "./AvatarAsistente";
import IconoChat from "./IconoChat";
import TextoSeguro from "./TextoSeguro";
import { useVentanaMovil } from "./useVentanaMovil";

const BIENVENIDA = "¡Hola! Pregúntame sobre la experiencia, proyectos o stack de Iván.";

const SUGERENCIAS = [
  "¿Qué stack usa?",
  "¿Dónde trabaja actualmente?",
  "Cuéntame de IAsocial",
  "Quiero contactarlo para un proyecto",
];

const UMBRAL_CONTADOR = 500;

const ESTILO_ICONO =
  "flex h-11 w-11 flex-shrink-0 items-center justify-center border border-slate-300 text-slate-700 transition-colors hover:border-cyan-500 hover:text-cyan-700 dark:border-white/20 dark:text-slate-100 dark:hover:text-cyan-300";

const ESTILO_SUGERENCIA =
  "group flex min-h-[52px] items-center justify-between gap-2 border border-indigo-300 bg-indigo-50/70 px-3.5 py-2 text-left text-sm font-bold text-indigo-900 transition-[border-color,background-color,translate] duration-200 hover:border-cyan-600 hover:bg-cyan-50 active:translate-x-px active:translate-y-px dark:border-cyan-300/35 dark:bg-white/5 dark:text-sky-100 dark:hover:border-cyan-300 dark:hover:bg-cyan-300/10 sm:min-h-12 sm:text-xs";

function Burbuja({ mensaje }: { mensaje: Mensaje }) {
  const delVisitante = mensaje.rol === "visitante";
  const estilo = delVisitante
    ? "ml-8 self-end rounded-l-[14px] bg-gradient-to-r from-blue-600 to-violet-600 font-semibold text-white [&_a]:!text-white"
    : mensaje.aviso
      ? "mr-6 self-start rounded-r-[14px] border-l-[3px] border-amber-600 bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
      : "mr-6 self-start rounded-r-[14px] border-l-[3px] border-cyan-600 bg-slate-100 dark:border-cyan-400 dark:bg-white/[0.07]";

  return (
    <div className={`chat-mensaje whitespace-pre-wrap break-words px-3.5 py-2.5 text-[15px] leading-relaxed sm:text-sm ${estilo}`}>
      <span className="sr-only">{delVisitante ? "Tú: " : "Asistente: "}</span>
      <TextoSeguro texto={mensaje.texto} />
    </div>
  );
}

export default function ChatPanel({ abierto, onCerrar }: { abierto: boolean; onCerrar: () => void }) {
  const [mensajes, setMensajes] = useState<Mensaje[]>(leerMensajes);
  const [texto, setTexto] = useState("");
  const [esperando, setEsperando] = useState(false);
  const sesion = useRef<string | null>(null);
  const peticion = useRef<AbortController | null>(null);
  const entrada = useRef<HTMLTextAreaElement>(null);
  const lista = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => guardarMensajes(mensajes), [mensajes]);

  useVentanaMovil(panel, abierto);

  useEffect(() => {
    if (!abierto || esperando) return;
    const tactil = window.matchMedia("(pointer: coarse)").matches;
    (tactil ? panel.current : entrada.current)?.focus();
  }, [abierto, esperando]);

  useEffect(() => {
    if (lista.current) lista.current.scrollTop = lista.current.scrollHeight;
  }, [mensajes, esperando, abierto]);

  useEffect(() => {
    const elemento = lista.current;
    if (!elemento) return;
    const observador = new ResizeObserver(() => {
      elemento.scrollTop = elemento.scrollHeight;
    });
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (evento: globalThis.KeyboardEvent) => {
      if (evento.key === "Escape") onCerrar();
    };
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto, onCerrar]);

  async function enviar(pregunta: string) {
    const message = pregunta.trim();
    if (!message || esperando) return;

    const controlador = new AbortController();
    peticion.current = controlador;
    sesion.current ??= obtenerSesion();
    setMensajes((previos) => [...previos, { rol: "visitante", texto: message }]);
    setTexto("");
    setEsperando(true);

    let respuesta: Mensaje = { rol: "asistente", texto: ERROR_NO_DISPONIBLE, aviso: true };
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, sessionId: sesion.current }),
        signal: controlador.signal,
      });
      const datos = await res.json().catch(() => null);
      if (res.ok && typeof datos?.reply === "string") {
        respuesta = { rol: "asistente", texto: datos.reply };
      } else if (typeof datos?.error === "string") {
        respuesta = { rol: "asistente", texto: datos.error, aviso: true };
      }
    } catch {}

    if (controlador.signal.aborted) return;
    setMensajes((previos) => [...previos, respuesta]);
    setEsperando(false);
  }

  function reiniciar() {
    peticion.current?.abort();
    sesion.current = crearSesion();
    setMensajes([]);
    setTexto("");
    setEsperando(false);
    entrada.current?.focus();
  }

  function alEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    enviar(texto);
  }

  function alEscribir(evento: KeyboardEvent<HTMLTextAreaElement>) {
    if (evento.key === "Enter" && !evento.shiftKey && !evento.nativeEvent.isComposing) {
      evento.preventDefault();
      enviar(texto);
    }
  }

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label="Asistente de Iván"
      tabIndex={-1}
      className={`${abierto ? "flex" : "hidden"} chat-panel fixed inset-x-0 top-[var(--chat-arriba,0px)] z-[70] h-[var(--chat-alto,100dvh)] flex-col font-sans text-slate-800 outline-none dark:text-slate-100 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:h-[580px] sm:max-h-[calc(100dvh-3rem)] sm:w-[384px] sm:rounded-r-[18px] sm:p-[2px]`}
    >
      <div className="chat-fondo flex min-h-0 flex-1 flex-col overflow-hidden sm:rounded-r-2xl">
        <header className="flex items-center gap-3 px-3.5 pb-3 pt-[max(0.875rem,env(safe-area-inset-top))]">
          <AvatarAsistente className="h-12 w-12" />
          <div className="min-w-0">
            <h2 className="text-[17px] font-extrabold leading-tight text-slate-900 dark:text-white">Asistente de Iván</h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">En línea · Portafolio y LinkedIn</p>
          </div>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={reiniciar} aria-label="Nueva conversación" title="Nueva conversación" className={ESTILO_ICONO}>
              <IconoChat nombre="reiniciar" />
            </button>
            <button type="button" onClick={onCerrar} aria-label="Cerrar chat" title="Cerrar" className={ESTILO_ICONO}>
              <IconoChat nombre="cerrar" />
            </button>
          </div>
        </header>
        <div className="chat-linea h-0.5 flex-shrink-0" aria-hidden="true" />

        <div
          ref={lista}
          role="log"
          aria-live="polite"
          className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-3.5 py-4 [scrollbar-color:rgba(100,116,139,0.45)_transparent] [scrollbar-width:thin]"
        >
          <Burbuja mensaje={{ rol: "asistente", texto: BIENVENIDA }} />
          {mensajes.map((mensaje, indice) => (
            <Burbuja key={indice} mensaje={mensaje} />
          ))}
          {esperando && (
            <p className="chat-mensaje flex items-center gap-1.5 self-start rounded-r-[14px] border-l-[3px] border-cyan-600 bg-slate-100 px-3.5 py-3.5 dark:border-cyan-400 dark:bg-white/[0.07]">
              <span className="sr-only">Escribiendo…</span>
              {[0, 1, 2].map((punto) => (
                <span
                  key={punto}
                  aria-hidden="true"
                  className="chat-punto h-2 w-2 rounded-full bg-cyan-600 dark:bg-cyan-300"
                  style={{ animationDelay: `${punto * 0.15}s` }}
                />
              ))}
            </p>
          )}
          {mensajes.length === 0 && (
            <div className="mt-auto grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
              {SUGERENCIAS.map((sugerencia) => (
                <button key={sugerencia} type="button" onClick={() => enviar(sugerencia)} className={ESTILO_SUGERENCIA}>
                  {sugerencia}
                  <IconoChat nombre="flecha" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          onSubmit={alEnviar}
          className="flex-shrink-0 border-t border-slate-200 px-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 dark:border-white/10"
        >
          <div className="flex items-end gap-2.5">
            <textarea
              ref={entrada}
              value={texto}
              onChange={(evento) => setTexto(evento.target.value)}
              onKeyDown={alEscribir}
              disabled={esperando}
              maxLength={MAX_CARACTERES}
              rows={1}
              aria-label="Escribe tu pregunta"
              placeholder="Escribe tu pregunta..."
              className="max-h-28 min-h-[50px] min-w-0 flex-1 resize-none rounded-none border border-cyan-600/70 bg-white px-3 py-[13px] text-base leading-snug text-slate-900 [field-sizing:content] placeholder:text-slate-500 focus:border-cyan-600 focus:outline-none focus:ring-[3px] focus:ring-cyan-500/20 disabled:opacity-60 dark:border-cyan-300/60 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-cyan-300 sm:text-sm"
            />
            <button
              type="submit"
              disabled={esperando || !texto.trim()}
              aria-label="Enviar"
              title="Enviar"
              className="flex h-[50px] w-[50px] flex-shrink-0 items-center justify-center bg-gradient-to-br from-cyan-600 to-indigo-500 text-white transition-[filter,opacity,translate] duration-200 hover:brightness-110 active:translate-x-px active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45"
            >
              <IconoChat nombre="flecha" />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 text-[11px] leading-tight text-slate-600 dark:text-slate-400">
            <span>Responde con Gemini. No escribas datos personales.</span>
            <span className="flex-shrink-0">{texto.length > UMBRAL_CONTADOR ? `${texto.length}/${MAX_CARACTERES}` : ""}</span>
          </div>
        </form>
      </div>
    </div>
  );
}
