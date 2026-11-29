"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ATRIBUTO_VIDRIO, MARCA_VIDRIO_LISTO, MARCA_VIDRIO_PENDIENTE } from "@/lib/vidrio/activacion";

type ConMarcas = Window & { [MARCA_VIDRIO_LISTO]?: boolean; [MARCA_VIDRIO_PENDIENTE]?: boolean };

export default function PantallaVidrio() {
  const ruta = usePathname();
  const pantalla = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const cerrar = useRef<() => void>(() => {});

  useEffect(() => {
    const raiz = document.documentElement;
    const contenedor = pantalla.current;
    const superficie = lienzo.current;
    const marcas = window as ConMarcas;
    if (!contenedor || !superficie || !marcas[MARCA_VIDRIO_PENDIENTE]) return;
    raiz.setAttribute(ATRIBUTO_VIDRIO, "");

    let vidrio: { presionar: () => void; destruir: () => void } | null = null;
    let cancelado = false;
    const desbordeAnterior = document.body.style.overflow;

    const liberar = () => {
      vidrio?.destruir();
      vidrio = null;
      document.body.style.overflow = desbordeAnterior;
      window.removeEventListener("keydown", alTeclear);
    };
    const quitar = () => {
      cancelado = true;
      marcas[MARCA_VIDRIO_PENDIENTE] = false;
      raiz.removeAttribute(ATRIBUTO_VIDRIO);
      liberar();
    };
    function alTeclear(evento: KeyboardEvent) {
      if (evento.key === "Escape") return quitar();
      if (evento.target instanceof HTMLButtonElement) return;
      if ((evento.key === "Enter" || evento.key === " ") && !evento.repeat) {
        evento.preventDefault();
        vidrio?.presionar();
      }
    }

    cerrar.current = quitar;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    window.addEventListener("keydown", alTeclear);

    import("@/lib/vidrio/motor")
      .then(({ crearVidrio }) => {
        if (cancelado) return;
        if (!marcas[MARCA_VIDRIO_PENDIENTE]) return quitar();
        vidrio = crearVidrio(superficie, {
          alRomper: () => contenedor.setAttribute("data-rompiendo", ""),
          alTerminar: quitar,
        });
        contenedor.setAttribute("data-listo", "");
        marcas[MARCA_VIDRIO_LISTO] = true;
      })
      .catch(quitar);

    return () => {
      cancelado = true;
      liberar();
    };
  }, []);

  useEffect(() => {
    if (ruta !== "/") cerrar.current();
  }, [ruta]);

  return (
    <div ref={pantalla} className="vidrio" role="dialog" aria-label="Portada de vidrio">
      <div className="vidrio-fondo" aria-hidden="true" />
      <button
        type="button"
        onClick={() => cerrar.current()}
        className="sr-only z-10 border border-cyan-300 bg-slate-950 px-4 py-3 text-sm font-bold text-white focus:not-sr-only focus:absolute focus:right-4 focus:top-4"
      >
        Saltar la portada y ver el portafolio
      </button>
      <canvas ref={lienzo} tabIndex={0} aria-label="Presiona tres veces para romper el vidrio y ver el portafolio" />
    </div>
  );
}
