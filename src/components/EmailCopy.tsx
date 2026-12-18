"use client";

import { useState } from "react";
import { CONTACTO } from "@/constants/portfolio";

const CORREO = CONTACTO.email;

export default function EmailCopy() {
  const [estado, setEstado] = useState<"idle" | "copiado" | "error">("idle");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(CORREO);
      setEstado("copiado");
    } catch {
      setEstado("error");
    }
    setTimeout(() => setEstado("idle"), 2500);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
      <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Escríbeme:</span>
      <a href={`mailto:${CORREO}`} className="font-mono text-sm px-3 py-2 border border-slate-300 dark:border-white/20 bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-100 break-all hover:underline">
        {CORREO}
      </a>
      <button
        type="button"
        onClick={copiar}
        className="min-h-10 px-4 text-sm font-bold bg-transparent text-blue-700 dark:text-blue-400 border border-blue-500 transition-all duration-200 hover:drop-shadow-[0_0_6px_rgba(59,130,246,0.5)] active:translate-x-px active:translate-y-px"
      >
        {estado === "copiado" ? "¡Copiado!" : estado === "error" ? "No se pudo copiar" : "Copiar"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {estado === "copiado" ? "Correo copiado al portapapeles" : estado === "error" ? "No se pudo copiar el correo" : ""}
      </span>
    </div>
  );
}
