import { useEffect, useRef, useState } from "react";
import { contarPalabras, primerasPalabras } from "@/lib/chatbot/texto";

const MS_POR_PALABRA = 25;
const MS_MAXIMO = 1500;

export function useEscritura(texto: string, activo: boolean, onTerminar: () => void): string {
  const total = contarPalabras(texto);
  const [visibles, setVisibles] = useState(1);
  const terminar = useRef(onTerminar);

  useEffect(() => {
    terminar.current = onTerminar;
  });

  useEffect(() => {
    if (!activo) return;
    const porPalabra = Math.min(MS_POR_PALABRA, MS_MAXIMO / total);
    const inicio = performance.now();
    let cuadro = requestAnimationFrame(function avanzar(ahora) {
      const cantidad = Math.max(1, Math.floor((ahora - inicio) / porPalabra) + 1);
      if (cantidad >= total) {
        terminar.current();
        return;
      }
      setVisibles(cantidad);
      cuadro = requestAnimationFrame(avanzar);
    });
    return () => cancelAnimationFrame(cuadro);
  }, [activo, total]);

  return activo ? primerasPalabras(texto, visibles) : texto;
}
