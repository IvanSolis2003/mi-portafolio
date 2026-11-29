"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const ChatPanel = dynamic(() => import("./ChatPanel"), { ssr: false });

export default function ChatWidget() {
  const [cargado, setCargado] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);
  const seCerro = useRef(false);

  const cerrar = useCallback(() => {
    seCerro.current = true;
    setAbierto(false);
  }, []);

  useEffect(() => {
    if (!abierto && seCerro.current) boton.current?.focus();
  }, [abierto]);

  function abrir() {
    setCargado(true);
    setAbierto(true);
  }

  return (
    <>
      <button
        ref={boton}
        type="button"
        onClick={abrir}
        aria-label="Pregúntale a Iván"
        aria-haspopup="dialog"
        aria-expanded={abierto}
        className={`${abierto ? "invisible" : ""} group fixed bottom-[68px] right-3 z-50 flex h-11 w-11 items-center justify-center rounded-none border border-blue-500 bg-white/80 text-blue-700 shadow-[3px_3px_0px_rgb(59,130,246)] backdrop-blur-md transition-[box-shadow,filter,translate] duration-200 hover:shadow-[4px_4px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.5)] active:translate-x-px active:translate-y-px active:shadow-[1px_1px_0px_rgb(59,130,246)] dark:bg-slate-900/70 dark:text-blue-300 md:bottom-24 md:right-6 md:h-14 md:w-14`}
      >
        <svg className="h-6 w-6 md:h-7 md:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h8M8 14h5m8-2a9 9 0 01-13.1 8L3 21l1-4.9A9 9 0 1121 12z" />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full mr-3 whitespace-nowrap bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 dark:bg-slate-100 dark:text-slate-900"
        >
          Pregúntale a Iván
        </span>
      </button>
      {cargado && <ChatPanel abierto={abierto} onCerrar={cerrar} />}
    </>
  );
}
