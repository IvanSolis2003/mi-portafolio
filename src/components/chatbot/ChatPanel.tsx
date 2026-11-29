"use client";

import { FormEvent, KeyboardEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import { registrarEvento } from "@/lib/chatbot/analitica";
import { enviarVoto, pedirRespuesta } from "@/lib/chatbot/cliente";
import { useTextos } from "@/lib/chatbot/i18n";
import {
  Mensaje,
  Voto,
  crearSesion,
  guardarMensajes,
  guardarVotos,
  leerMarca,
  leerMensajes,
  leerVotos,
  marcar,
  obtenerSesion,
} from "@/lib/chatbot/sesion";
import { MAX_CARACTERES } from "@/lib/chatbot/validacion";
import AvatarAsistente from "./AvatarAsistente";
import { BURBUJA, SUGERENCIA } from "./estilos";
import FormularioContacto from "./FormularioContacto";
import IconoChat from "./IconoChat";
import MensajeAsistente from "./MensajeAsistente";
import { useDesplazamiento } from "./useDesplazamiento";
import { CONSULTA_MOVIL, useVentanaMovil } from "./useVentanaMovil";

const UMBRAL_CONTADOR = 500;

const ESTILO_ICONO =
  "flex h-11 w-11 flex-shrink-0 items-center justify-center border border-slate-300 text-slate-700 transition-colors hover:border-cyan-500 hover:text-cyan-700 dark:border-white/20 dark:text-slate-100 dark:hover:text-cyan-300";

export default function ChatPanel({ abierto, onCerrar }: { abierto: boolean; onCerrar: () => void }) {
  const textos = useTextos();
  const [mensajes, setMensajes] = useState<Mensaje[]>(leerMensajes);
  const [votos, setVotos] = useState(leerVotos);
  const [texto, setTexto] = useState("");
  const [esperando, setEsperando] = useState(false);
  const [animando, setAnimando] = useState<Mensaje | null>(null);
  const [conFormulario, setConFormulario] = useState(false);
  const [contactoEnviado, setContactoEnviado] = useState(() => leerMarca("contacto"));
  const sesion = useRef<string | null>(null);
  const peticion = useRef<AbortController | null>(null);
  const entrada = useRef<HTMLTextAreaElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { lista, contenido, pendiente, ajustar, alDesplazar, seguirFinal, anclar, irARespuesta } = useDesplazamiento();

  useEffect(() => guardarMensajes(mensajes), [mensajes]);

  useEffect(() => guardarVotos(votos), [votos]);

  useVentanaMovil(panel, abierto);

  useEffect(() => {
    if (!abierto || esperando) return;
    const tactil = window.matchMedia("(pointer: coarse)").matches;
    (tactil ? panel.current : entrada.current)?.focus();
  }, [abierto, esperando]);

  useLayoutEffect(() => ajustar(), [mensajes, esperando, abierto, ajustar]);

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
    seguirFinal();
    setAnimando(null);
    setConFormulario(false);
    setMensajes((previos) => [...previos, { rol: "visitante", texto: message }]);
    setTexto("");
    setEsperando(true);
    registrarEvento("chat_message_sent");

    const respuesta = await pedirRespuesta(message, sesion.current, controlador.signal);

    if (controlador.signal.aborted) return;
    anclar();
    const sinAnimacion = respuesta.error || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAnimando(sinAnimacion ? null : respuesta);
    setMensajes((previos) => [...previos, respuesta]);
    setEsperando(false);
  }

  function abrirFormulario() {
    if (esperando) return;
    setConFormulario(true);
  }

  function alEnviarContacto(email: string) {
    marcar("contacto");
    registrarEvento("chat_contact_submitted");
    setContactoEnviado(true);
    setConFormulario(false);
    seguirFinal();
    setMensajes((previos) => [...previos, { rol: "asistente", texto: "", enviadoA: email }]);
  }

  function cancelarFormulario() {
    setConFormulario(false);
    seguirFinal();
    entrada.current?.focus();
  }

  function votar(messageId: string, rating: Voto) {
    if (votos[messageId]) return;
    setVotos((previos) => ({ ...previos, [messageId]: rating }));
    enviarVoto(messageId, rating);
    registrarEvento("chat_feedback", { rating });
  }

  function reiniciar() {
    peticion.current?.abort();
    sesion.current = crearSesion();
    seguirFinal();
    setMensajes([]);
    setTexto("");
    setEsperando(false);
    setAnimando(null);
    setConFormulario(false);
    entrada.current?.focus();
  }

  function alVerProyecto(proyecto: string) {
    registrarEvento("chat_project_card_click", { proyecto });
    if (window.matchMedia(CONSULTA_MOVIL).matches) onCerrar();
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
      aria-label={textos.titulo}
      lang={textos.idioma}
      tabIndex={-1}
      className={`${abierto ? "flex" : "hidden"} chat-panel fixed inset-x-0 top-[var(--chat-arriba,0px)] z-[70] h-[var(--chat-alto,100dvh)] flex-col font-sans text-slate-800 outline-none dark:text-slate-100 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:h-[580px] sm:max-h-[calc(100dvh-3rem)] sm:w-[384px] sm:rounded-r-[18px] sm:p-[2px]`}
    >
      <div className="chat-fondo flex min-h-0 flex-1 flex-col overflow-hidden sm:rounded-r-2xl">
        <header className="flex items-center gap-3 px-3.5 pb-3 pt-[max(0.875rem,env(safe-area-inset-top))]">
          <AvatarAsistente className="h-12 w-12" />
          <div className="min-w-0">
            <h2 className="text-[17px] font-extrabold leading-tight text-slate-900 dark:text-white">{textos.titulo}</h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{textos.subtitulo}</p>
          </div>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={reiniciar} aria-label={textos.nuevaConversacion} title={textos.nuevaConversacion} className={ESTILO_ICONO}>
              <IconoChat nombre="reiniciar" />
            </button>
            <button type="button" onClick={onCerrar} aria-label={textos.cerrarChat} title={textos.cerrar} className={ESTILO_ICONO}>
              <IconoChat nombre="cerrar" />
            </button>
          </div>
        </header>
        <div className="chat-linea h-0.5 flex-shrink-0" aria-hidden="true" />

        <div className="relative flex min-h-0 flex-1 flex-col">
          <div
            ref={lista}
            onScroll={alDesplazar}
            role="log"
            aria-live="polite"
            className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-color:rgba(100,116,139,0.45)_transparent] [scrollbar-width:thin]"
          >
            <div ref={contenido} className="flex min-h-full flex-col gap-3 px-3.5 py-4">
              <MensajeAsistente mensaje={{ rol: "asistente", texto: textos.bienvenida }} />
              {mensajes.map((mensaje, indice) =>
                mensaje.rol === "visitante" ? (
                  <div
                    key={indice}
                    className={`${BURBUJA} ml-8 self-end whitespace-pre-wrap rounded-l-[14px] bg-gradient-to-r from-blue-600 to-violet-600 font-semibold text-white [overflow-wrap:anywhere]`}
                  >
                    <span className="sr-only">{textos.prefijoVisitante}</span>
                    {mensaje.texto}
                  </div>
                ) : (
                  <MensajeAsistente
                    key={indice}
                    mensaje={mensaje}
                    animar={animando === mensaje}
                    esUltimo={indice === mensajes.length - 1 && !conFormulario}
                    voto={mensaje.messageId ? votos[mensaje.messageId] : undefined}
                    contactoEnviado={contactoEnviado}
                    onDejarDatos={abrirFormulario}
                    onVotar={votar}
                    onTerminarEscritura={() => setAnimando(null)}
                    onSugerencia={enviar}
                    onVerProyecto={alVerProyecto}
                  />
                )
              )}
              {conFormulario && <FormularioContacto onEnviado={alEnviarContacto} onCancelar={cancelarFormulario} />}
              {esperando && (
                <p className="chat-mensaje flex items-center gap-1.5 self-start rounded-r-[14px] border-l-[3px] border-cyan-600 bg-slate-100 px-3.5 py-3.5 dark:border-cyan-400 dark:bg-white/[0.07]">
                  <span className="sr-only">{textos.escribiendo}</span>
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
                  {textos.preguntasIniciales.map((pregunta) => (
                    <button
                      key={pregunta}
                      type="button"
                      onClick={() => enviar(pregunta)}
                      className={`${SUGERENCIA} min-h-[52px] px-3.5 py-2 text-sm sm:min-h-12 sm:text-xs`}
                    >
                      {pregunta}
                      <IconoChat nombre="flecha" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          {pendiente && (
            <button
              type="button"
              onClick={irARespuesta}
              className="chat-mensaje absolute bottom-3 left-1/2 flex min-h-10 -translate-x-1/2 items-center gap-1.5 whitespace-nowrap bg-gradient-to-br from-cyan-700 to-indigo-600 px-4 text-xs font-bold text-white shadow-lg"
            >
              <IconoChat nombre="abajo" className="h-4 w-4" />
              {textos.nuevoMensaje}
            </button>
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
              aria-label={textos.etiquetaEntrada}
              placeholder={textos.marcador}
              className="max-h-28 min-h-[50px] min-w-0 flex-1 resize-none rounded-none border border-cyan-600/70 bg-white px-3 py-[13px] text-base leading-snug text-slate-900 [field-sizing:content] placeholder:text-slate-500 focus:border-cyan-600 focus:outline-none focus:ring-[3px] focus:ring-cyan-500/20 disabled:opacity-60 dark:border-cyan-300/60 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400 dark:focus:border-cyan-300 sm:text-sm"
            />
            <button
              type="submit"
              disabled={esperando || !texto.trim()}
              aria-label={textos.enviar}
              title={textos.enviar}
              className="flex h-[50px] w-[50px] flex-shrink-0 items-center justify-center bg-gradient-to-br from-cyan-600 to-indigo-500 text-white transition-[filter,opacity,translate] duration-200 hover:brightness-110 active:translate-x-px active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45"
            >
              <IconoChat nombre="flecha" />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between gap-3 text-[11px] leading-tight text-slate-600 dark:text-slate-400">
            <span>{textos.pie}</span>
            <span className="flex-shrink-0">{texto.length > UMBRAL_CONTADOR ? `${texto.length}/${MAX_CARACTERES}` : ""}</span>
          </div>
        </form>
      </div>
    </div>
  );
}
