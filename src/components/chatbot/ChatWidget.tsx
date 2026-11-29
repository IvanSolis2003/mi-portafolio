"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CONTACTO } from "@/constants/contacto";
import { registrarEvento } from "@/lib/chatbot/analitica";
import { useTextos } from "@/lib/chatbot/i18n";
import { leerMarca, marcar } from "@/lib/chatbot/sesion";
import AvatarAsistente from "./AvatarAsistente";
import IconoChat from "./IconoChat";
import { useBurbuja } from "./useBurbuja";

const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

const FLOTANTE =
  "rounded-full shadow-[0_8px_24px_rgba(15,23,42,0.4)] transition-[filter,translate] duration-200 hover:brightness-110 active:translate-x-px active:translate-y-px";

const sinSuscripcion = () => () => {};

export default function ChatWidget() {
  const textos = useTextos();
  const [cargado, setCargado] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const seCerro = useRef(false);
  const abiertoAntes = useSyncExternalStore(
    sinSuscripcion,
    () => leerMarca("abierto"),
    () => true
  );
  const burbuja = useBurbuja(abierto);

  const cerrar = useCallback(() => {
    seCerro.current = true;
    setAbierto(false);
  }, []);

  useEffect(() => {
    if (!abierto && seCerro.current) boton.current?.focus();
  }, [abierto]);

  function abrir() {
    marcar("abierto");
    registrarEvento("chat_open");
    burbuja.descartar();
    setCargado(true);
    setAbierto(true);
  }

  return (
    <>
      <div
        lang={textos.idioma}
        className={`${abierto ? "invisible" : ""} chat-flotante pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 z-50 flex flex-col items-end gap-3 font-sans md:bottom-6 md:right-6`}
      >
        {burbuja.visible && (
          <div className="chat-burbuja pointer-events-auto flex max-w-[min(17rem,calc(100vw-1.5rem))] items-start gap-1 rounded-2xl rounded-br-sm border border-slate-200 bg-white p-1.5 shadow-[0_8px_24px_rgba(15,23,42,0.3)] dark:border-white/15 dark:bg-slate-900">
            <button type="button" onClick={abrir} className="px-2 py-1.5 text-left text-sm font-bold leading-snug text-slate-900 dark:text-white">
              {textos.burbuja}
            </button>
            <button
              type="button"
              onClick={burbuja.descartar}
              aria-label={textos.cerrarBurbuja}
              title={textos.cerrarBurbuja}
              className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <IconoChat nombre="cerrar" className="h-4 w-4" />
            </button>
          </div>
        )}
        <button
          ref={boton}
          type="button"
          onClick={abrir}
          aria-label={textos.lanzador}
          aria-haspopup="dialog"
          aria-expanded={abierto}
          className={`chat-lanzador pointer-events-auto flex h-13 min-w-13 items-center justify-center gap-3 p-1 text-[15px] font-extrabold text-white md:h-14 md:min-w-14 ${FLOTANTE}`}
        >
          <span className={`flex rounded-full ${cargado || abiertoAntes ? "" : "chat-llamado"}`}>
            <AvatarAsistente className="h-11 w-11 md:h-12 md:w-12" />
          </span>
          <span className="chat-etiqueta">{textos.lanzador}</span>
        </button>
        <a
          href={CONTACTO.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={textos.whatsappFlotante}
          title={textos.whatsappFlotante}
          className={`pointer-events-auto flex h-13 w-13 items-center justify-center border-2 border-[#25D366] bg-white text-emerald-600 dark:bg-slate-900 dark:text-[#25D366] md:h-14 md:w-14 ${FLOTANTE}`}
        >
          <svg className="h-6 w-6 md:h-7 md:w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>
      </div>
      {cargado && <ChatPanel abierto={abierto} onCerrar={cerrar} />}
    </>
  );
}
