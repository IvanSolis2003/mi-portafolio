"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import AvatarAsistente from "./AvatarAsistente";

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
    document.documentElement.toggleAttribute("data-chat-abierto", abierto);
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
        className={`${abierto ? "invisible" : ""} chat-lanzador fixed bottom-[68px] right-3 z-50 flex items-center gap-3 rounded-none p-[5px] text-[15px] font-extrabold text-white outline-offset-4 transition-[filter,translate] duration-200 hover:brightness-110 active:translate-x-px active:translate-y-px md:bottom-24 md:right-6 md:py-2 md:pl-2 md:pr-5`}
      >
        <AvatarAsistente className="h-[52px] w-[52px] md:h-10 md:w-10" />
        <span className="hidden md:inline">Pregúntale a Iván</span>
      </button>
      {cargado && <ChatPanel abierto={abierto} onCerrar={cerrar} />}
    </>
  );
}
