"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { ERROR_NO_DISPONIBLE } from "@/lib/chatbot/mensajes";
import { Mensaje, crearSesion, guardarMensajes, leerMensajes, obtenerSesion } from "@/lib/chatbot/sesion";
import { MAX_CARACTERES } from "@/lib/chatbot/validacion";
import TextoSeguro from "./TextoSeguro";

const BIENVENIDA = "¡Hola! Pregúntame sobre la experiencia, proyectos o stack de Iván.";

const SUGERENCIAS = [
  "¿Qué stack usa?",
  "¿Dónde trabaja actualmente?",
  "Cuéntame de IAsocial",
  "Quiero contactarlo para un proyecto",
];

const UMBRAL_CONTADOR = 500;

const ESTILO_BOTON =
  "min-h-10 border border-blue-600 bg-transparent px-3 py-1.5 text-xs font-bold text-blue-700 shadow-[2px_2px_0px_rgb(59,130,246)] transition-all duration-200 hover:shadow-[3px_3px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:translate-x-px active:translate-y-px active:shadow-[1px_1px_0px_rgb(59,130,246)] disabled:cursor-not-allowed disabled:opacity-50 dark:border-blue-400 dark:text-blue-300";

function Burbuja({ mensaje }: { mensaje: Mensaje }) {
  const delVisitante = mensaje.rol === "visitante";
  const estilo = delVisitante
    ? "ml-8 self-end border-blue-600 dark:border-blue-400"
    : mensaje.aviso
      ? "mr-8 self-start rounded-r-xl border-amber-600 border-l-[3px] bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
      : "mr-8 self-start rounded-r-xl border-slate-200 border-l-[3px] border-l-blue-500 bg-slate-50 dark:border-white/15 dark:border-l-blue-500 dark:bg-slate-800";

  return (
    <div className={`whitespace-pre-wrap break-words border px-3 py-2 text-sm leading-relaxed ${estilo}`}>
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

  useEffect(() => guardarMensajes(mensajes), [mensajes]);

  useEffect(() => {
    if (abierto && !esperando) entrada.current?.focus();
  }, [abierto, esperando]);

  useEffect(() => {
    if (lista.current) lista.current.scrollTop = lista.current.scrollHeight;
  }, [mensajes, esperando, abierto]);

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
      role="dialog"
      aria-label="Asistente de Iván"
      className={`${abierto ? "flex" : "hidden"} fixed inset-0 z-[70] h-[100dvh] flex-col bg-white font-sans text-slate-800 dark:bg-slate-900 dark:text-slate-100 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-3rem)] sm:w-[380px] sm:rounded-r-xl sm:border sm:border-l-[3px] sm:border-slate-200 sm:border-l-blue-500 sm:shadow-[4px_4px_0px_rgb(29,78,216)] sm:dark:border-white/15 sm:dark:border-l-blue-500`}
    >
      <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-4 dark:border-white/15">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Asistente de Iván</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">Respondo con lo que hay en su portafolio y LinkedIn</p>
          <button type="button" onClick={reiniciar} className={`${ESTILO_BOTON} mt-3`}>
            Nueva conversación
          </button>
        </div>
        <button
          type="button"
          onClick={onCerrar}
          aria-label="Cerrar chat"
          className="h-10 w-10 flex-shrink-0 border border-slate-300 text-slate-700 transition-colors hover:border-blue-500 dark:border-white/20 dark:text-slate-200"
        >
          ✕
        </button>
      </div>

      <div ref={lista} role="log" aria-live="polite" className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4">
        <Burbuja mensaje={{ rol: "asistente", texto: BIENVENIDA }} />
        {mensajes.map((mensaje, indice) => (
          <Burbuja key={indice} mensaje={mensaje} />
        ))}
        {esperando && (
          <p className="mr-8 animate-pulse self-start text-sm text-slate-600 motion-reduce:animate-none dark:text-slate-400">
            Escribiendo…
          </p>
        )}
        {mensajes.length === 0 && (
          <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
            {SUGERENCIAS.map((sugerencia) => (
              <button key={sugerencia} type="button" onClick={() => enviar(sugerencia)} className={ESTILO_BOTON}>
                {sugerencia}
              </button>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={alEnviar} className="border-t border-slate-200 p-4 dark:border-white/15">
        <textarea
          ref={entrada}
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          onKeyDown={alEscribir}
          disabled={esperando}
          maxLength={MAX_CARACTERES}
          rows={2}
          aria-label="Escribe tu pregunta"
          placeholder="Escribe tu pregunta..."
          className="w-full resize-none rounded-none border border-slate-300 bg-transparent px-3 py-2 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none disabled:opacity-60 dark:border-white/20 dark:text-white dark:placeholder:text-slate-400 sm:text-sm"
        />
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-[11px] leading-tight text-slate-600 dark:text-slate-400">
            Responde con Gemini. No escribas datos personales.
          </span>
          <span className="ml-auto text-xs text-slate-600 dark:text-slate-400">
            {texto.length > UMBRAL_CONTADOR ? `${texto.length}/${MAX_CARACTERES}` : ""}
          </span>
          <button type="submit" disabled={esperando || !texto.trim()} className={ESTILO_BOTON}>
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}
