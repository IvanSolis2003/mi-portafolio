"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TECH, TechId } from "../constants/tech";

const MITAD_TOOLTIP = 90;

export default function TechIcon({ id, etiqueta }: { id: TechId; etiqueta: string }) {
  const { Icon, color } = TECH[id];
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  const abrir = useCallback((el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const x = Math.min(Math.max(r.left + r.width / 2, MITAD_TOOLTIP + 8), window.innerWidth - MITAD_TOOLTIP - 8);
    setPos({ x, y: r.top - 8 });
  }, []);

  const cerrar = useCallback(() => setPos(null), []);

  useEffect(() => {
    if (!pos) return;
    window.addEventListener("scroll", cerrar, { passive: true });
    return () => window.removeEventListener("scroll", cerrar);
  }, [pos, cerrar]);

  return (
    <>
      <span
        role="img"
        aria-label={etiqueta}
        tabIndex={0}
        onMouseEnter={(e) => abrir(e.currentTarget)}
        onMouseLeave={cerrar}
        onFocus={(e) => abrir(e.currentTarget)}
        onBlur={cerrar}
        className="inline-flex h-[38px] w-[38px] items-center justify-center border border-slate-200 dark:border-white/15 bg-white/60 dark:bg-white/5 rounded-md outline-none transition-colors hover:border-blue-500/60 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/50"
      >
        <Icon
          aria-hidden="true"
          className={color ? "h-[22px] w-[22px]" : "h-[22px] w-[22px] text-slate-900 dark:text-white"}
          style={color ? { color } : undefined}
        />
      </span>
      {pos &&
        createPortal(
          <span
            aria-hidden="true"
            style={{ left: pos.x, top: pos.y, maxWidth: MITAD_TOOLTIP * 2 }}
            className="pointer-events-none fixed z-[60] -translate-x-1/2 -translate-y-full rounded-md bg-slate-900 dark:bg-slate-100 px-2.5 py-1.5 text-center text-xs font-semibold text-white dark:text-slate-900 shadow-lg"
          >
            {etiqueta}
          </span>,
          document.body
        )}
    </>
  );
}
