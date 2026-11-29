import { useCallback, useEffect, useRef, useState } from "react";

type Modo = "final" | "respuesta" | "libre";

const MARGEN_FINAL = 48;
const MARGEN_SUPERIOR = 12;
const ASOMO_VISIBLE = 40;

function ultimaRespuesta(lista: HTMLElement) {
  return Array.from(lista.querySelectorAll<HTMLElement>("[data-respuesta]")).at(-1);
}

export function useDesplazamiento() {
  const lista = useRef<HTMLDivElement>(null);
  const contenido = useRef<HTMLDivElement>(null);
  const modo = useRef<Modo>("final");
  const esperado = useRef(0);
  const [pendiente, setPendiente] = useState(false);

  const ajustar = useCallback(() => {
    const elemento = lista.current;
    if (!elemento) return;
    if (modo.current === "libre") {
      if (!elemento.scrollTop) elemento.scrollTop = esperado.current;
      return;
    }
    const enfocado = document.activeElement;
    if (enfocado && elemento.contains(enfocado) && enfocado.matches("input, textarea")) {
      enfocado.scrollIntoView({ block: "nearest" });
    } else if (modo.current === "final") {
      elemento.scrollTop = elemento.scrollHeight;
    } else {
      const respuesta = ultimaRespuesta(elemento);
      if (respuesta) elemento.scrollTop = respuesta.offsetTop - MARGEN_SUPERIOR;
    }
    esperado.current = elemento.scrollTop;
  }, []);

  useEffect(() => {
    const observador = new ResizeObserver(ajustar);
    if (lista.current) observador.observe(lista.current);
    if (contenido.current) observador.observe(contenido.current);
    return () => observador.disconnect();
  }, [ajustar]);

  function alDesplazar() {
    const elemento = lista.current;
    if (!elemento || Math.abs(elemento.scrollTop - esperado.current) <= 2) return;
    esperado.current = elemento.scrollTop;
    const alFinal = elemento.scrollHeight - elemento.scrollTop - elemento.clientHeight <= MARGEN_FINAL;
    modo.current = alFinal ? "final" : "libre";
    if (!pendiente) return;
    const respuesta = ultimaRespuesta(elemento);
    if (alFinal || (respuesta && elemento.scrollTop + elemento.clientHeight > respuesta.offsetTop + ASOMO_VISIBLE)) {
      setPendiente(false);
    }
  }

  function seguirFinal() {
    modo.current = "final";
    setPendiente(false);
  }

  function anclar() {
    if (modo.current === "libre") setPendiente(true);
    else modo.current = "respuesta";
  }

  function irARespuesta() {
    modo.current = "respuesta";
    setPendiente(false);
    ajustar();
  }

  return { lista, contenido, pendiente, ajustar, alDesplazar, seguirFinal, anclar, irARespuesta };
}
