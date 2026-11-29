"use client";

import { useEffect, useState } from "react";
import { useTextos } from "@/lib/chatbot/i18n";
import type { Voto } from "@/lib/chatbot/sesion";
import { sinMarcas } from "@/lib/chatbot/texto";
import IconoChat from "./IconoChat";

const ESTILO =
  "flex h-9 min-w-9 items-center justify-center gap-1 px-2 text-xs font-bold outline-offset-0 transition-colors hover:text-cyan-700 disabled:cursor-default dark:hover:text-cyan-300 sm:h-8 sm:min-w-8";

const DURACION_AVISO = 1500;

export default function AccionesMensaje({
  texto,
  voto,
  onVotar,
}: {
  texto: string;
  voto?: Voto;
  onVotar: (rating: Voto) => void;
}) {
  const textos = useTextos();
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const temporizador = window.setTimeout(() => setCopiado(false), DURACION_AVISO);
    return () => window.clearTimeout(temporizador);
  }, [copiado]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(sinMarcas(texto));
      setCopiado(true);
    } catch {}
  }

  const votos = [
    { rating: 1, icono: "pulgarArriba", etiqueta: textos.votoPositivo },
    { rating: -1, icono: "pulgarAbajo", etiqueta: textos.votoNegativo },
  ] as const;

  return (
    <div
      className={`-mt-1 flex items-center text-slate-500 transition-opacity dark:text-slate-400 ${
        voto ? "" : "[@media(hover:hover)]:opacity-0 group-focus-within:opacity-100! group-hover:opacity-100!"
      }`}
    >
      <button type="button" onClick={copiar} aria-label={textos.copiar} title={textos.copiar} className={ESTILO}>
        <IconoChat nombre={copiado ? "listo" : "copiar"} className="h-4 w-4" />
        <span role="status">{copiado ? textos.copiado : ""}</span>
      </button>
      {votos.map(({ rating, icono, etiqueta }) => (
        <button
          key={rating}
          type="button"
          onClick={() => onVotar(rating)}
          disabled={voto !== undefined}
          aria-pressed={voto === rating}
          aria-label={etiqueta}
          title={etiqueta}
          className={`${ESTILO} ${voto === rating ? "text-cyan-700 dark:text-cyan-300" : voto ? "opacity-40" : ""}`}
        >
          <IconoChat nombre={icono} className={`h-4 w-4 ${voto === rating ? "fill-current/25" : ""}`} />
        </button>
      ))}
    </div>
  );
}
