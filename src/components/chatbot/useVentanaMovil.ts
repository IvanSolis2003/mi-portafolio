import { RefObject, useEffect } from "react";

export const CONSULTA_MOVIL = "(max-width: 639px)";

export function useVentanaMovil(panel: RefObject<HTMLDivElement | null>, abierto: boolean) {
  useEffect(() => {
    const elemento = panel.current;
    const ventana = window.visualViewport;
    if (!abierto || !elemento || !ventana) return;

    const consulta = window.matchMedia(CONSULTA_MOVIL);
    const desbordeAnterior = document.body.style.overflow;

    const ajustar = () => {
      if (consulta.matches) {
        document.body.style.overflow = "hidden";
        elemento.style.setProperty("--chat-alto", `${ventana.height}px`);
        elemento.style.setProperty("--chat-arriba", `${ventana.offsetTop}px`);
      } else {
        document.body.style.overflow = desbordeAnterior;
        elemento.style.removeProperty("--chat-alto");
        elemento.style.removeProperty("--chat-arriba");
      }
    };

    ajustar();
    ventana.addEventListener("resize", ajustar);
    ventana.addEventListener("scroll", ajustar);
    return () => {
      ventana.removeEventListener("resize", ajustar);
      ventana.removeEventListener("scroll", ajustar);
      document.body.style.overflow = desbordeAnterior;
    };
  }, [panel, abierto]);
}
