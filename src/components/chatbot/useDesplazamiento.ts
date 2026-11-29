import { useCallback, useEffect, useRef, useState } from "react";

type Modo = { tipo: "final" } | { tipo: "inicio"; indice: number } | { tipo: "libre" };

const MARGEN_FINAL = 48;
const MARGEN_SUPERIOR = 12;
const ASOMO_VISIBLE = 40;

function buscarMensaje(lista: HTMLElement, indice: number) {
  return lista.querySelector<HTMLElement>(`[data-indice="${indice}"]`);
}

export function useDesplazamiento() {
  const lista = useRef<HTMLDivElement>(null);
  const contenido = useRef<HTMLDivElement>(null);
  const modo = useRef<Modo>({ tipo: "final" });
  const esperado = useRef(0);
  const [pendiente, setPendiente] = useState<number | null>(null);

  const ajustar = useCallback(() => {
    const elemento = lista.current;
    const actual = modo.current;
    if (!elemento || actual.tipo === "libre") return;
    if (actual.tipo === "final") {
      elemento.scrollTop = elemento.scrollHeight;
    } else {
      const mensaje = buscarMensaje(elemento, actual.indice);
      if (mensaje) elemento.scrollTop = mensaje.offsetTop - MARGEN_SUPERIOR;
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
    modo.current = alFinal ? { tipo: "final" } : { tipo: "libre" };
    if (pendiente === null) return;
    const mensaje = buscarMensaje(elemento, pendiente);
    if (alFinal || (mensaje && elemento.scrollTop + elemento.clientHeight > mensaje.offsetTop + ASOMO_VISIBLE)) {
      setPendiente(null);
    }
  }

  function seguirFinal() {
    modo.current = { tipo: "final" };
    setPendiente(null);
  }

  function anclar(indice: number) {
    if (modo.current.tipo === "libre") setPendiente(indice);
    else modo.current = { tipo: "inicio", indice };
  }

  function irA(indice: number) {
    modo.current = { tipo: "inicio", indice };
    setPendiente(null);
    ajustar();
  }

  return { lista, contenido, pendiente, ajustar, alDesplazar, seguirFinal, anclar, irA };
}
