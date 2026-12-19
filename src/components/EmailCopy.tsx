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
    <div className="flex flex-wrap items-center gap-2.5 min-w-0">
      <a href={`mailto:${CORREO}`} className="min-w-0 text-sm font-semibold text-slate-900 dark:text-slate-100 [overflow-wrap:anywhere] hover:underline">
        {CORREO}
      </a>
      <button
        type="button"
        onClick={copiar}
        className="min-h-11 shrink-0 px-3 text-sm font-semibold rounded-md bg-transparent text-blue-700 dark:text-blue-400 border border-slate-400 dark:border-slate-500 transition-colors hover:border-blue-500 hover:bg-slate-100 dark:hover:bg-slate-800"
      >
        {estado === "copiado" ? "¡Copiado!" : estado === "error" ? "No se pudo copiar" : "Copiar"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {estado === "copiado" ? "Correo copiado al portapapeles" : estado === "error" ? "No se pudo copiar el correo" : ""}
      </span>
    </div>
  );
}
