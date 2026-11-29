import { useEffect, useState } from "react";
import { leerMarca, marcar } from "@/lib/chatbot/sesion";
import { ATRIBUTO_VIDRIO } from "@/lib/vidrio/activacion";

const ESPERA_MS = 8000;

export function useBurbuja(chatAbierto: boolean) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (leerMarca("abierto") || leerMarca("burbuja")) return;
    const raiz = document.documentElement;
    let temporizador = 0;
    const programar = () => {
      temporizador = window.setTimeout(() => {
        if (leerMarca("abierto")) return;
        marcar("burbuja");
        setVisible(true);
      }, ESPERA_MS);
    };
    const observador = new MutationObserver(() => {
      if (raiz.hasAttribute(ATRIBUTO_VIDRIO)) return;
      observador.disconnect();
      programar();
    });
    if (raiz.hasAttribute(ATRIBUTO_VIDRIO)) observador.observe(raiz, { attributeFilter: [ATRIBUTO_VIDRIO] });
    else programar();
    return () => {
      observador.disconnect();
      window.clearTimeout(temporizador);
    };
  }, []);

  return { visible: visible && !chatAbierto, descartar: () => setVisible(false) };
}
