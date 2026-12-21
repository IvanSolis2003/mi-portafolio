"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ATRIBUTO_VIDRIO, CLAVE_VIDRIO_VISTO, MARCA_VIDRIO_LISTO, MARCA_VIDRIO_PENDIENTE, PARAMETRO_REPETIR } from "@/lib/vidrio/activacion";
import type { crearVidrio } from "@/lib/vidrio/motor";

type ConMarcas = Window & { [MARCA_VIDRIO_LISTO]?: boolean; [MARCA_VIDRIO_PENDIENTE]?: boolean };

const PISTAS = [
  "Toca el vidrio tres veces para abrirlo",
  "Un golpe más cerca de descubrirlo",
  "Un último toque para entrar",
  "Abriendo el portafolio…",
];

const sinSuscripcion = () => () => {};

export default function PantallaVidrio() {
  const ruta = usePathname();
  const pantalla = useRef<HTMLDialogElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const nucleo = useRef<HTMLButtonElement>(null);
  const motor = useRef<ReturnType<typeof crearVidrio> | null>(null);
  const cerrar = useRef<() => void>(() => {});
  const preferenciaVibracion = useRef(false);
  const [vibracionActiva, setVibracionActiva] = useState(false);
  const admiteVibracion = useSyncExternalStore(
    sinSuscripcion,
    () => typeof navigator.vibrate === "function",
    () => false
  );
  const [golpes, setGolpes] = useState(0);

  useEffect(() => {
    const raiz = document.documentElement;
    const contenedor = pantalla.current;
    const superficie = lienzo.current;
    const marcas = window as ConMarcas;
    if (!contenedor || !superficie || !marcas[MARCA_VIDRIO_PENDIENTE]) return;
    raiz.setAttribute(ATRIBUTO_VIDRIO, "");

    let cancelado = false;
    const desbordeAnterior = document.body.style.overflow;
    const observador = new MutationObserver(() => {
      if (!raiz.hasAttribute(ATRIBUTO_VIDRIO)) quitar(false);
    });

    const liberar = () => {
      observador.disconnect();
      motor.current?.destruir();
      motor.current = null;
      if (contenedor.open) contenedor.close();
      document.body.style.overflow = desbordeAnterior;
    };
    function quitar(visto = true) {
      if (cancelado) return;
      cancelado = true;
      if (visto) {
        try { sessionStorage.setItem(CLAVE_VIDRIO_VISTO, "1"); } catch {}
      }
      marcas[MARCA_VIDRIO_PENDIENTE] = false;
      raiz.removeAttribute(ATRIBUTO_VIDRIO);
      liberar();
      if (location.pathname === "/") {
        const url = new URL(location.href);
        if (url.searchParams.has(PARAMETRO_REPETIR)) {
          url.searchParams.delete(PARAMETRO_REPETIR);
          history.replaceState(history.state, "", url);
        }
        if (visto) document.getElementById("contenido-principal")?.focus({ preventScroll: true });
      }
    }

    cerrar.current = quitar;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);
    observador.observe(raiz, { attributeFilter: [ATRIBUTO_VIDRIO] });

    import("@/lib/vidrio/motor")
      .then(({ crearVidrio }) => {
        if (cancelado) return;
        if (!marcas[MARCA_VIDRIO_PENDIENTE]) return quitar(false);
        motor.current = crearVidrio(superficie, {
          alGolpear: setGolpes,
          alRomper: () => contenedor.setAttribute("data-rompiendo", ""),
          alTerminar: quitar,
          vibracionHabilitada: () => preferenciaVibracion.current,
        });
        contenedor.setAttribute("data-listo", "");
        contenedor.showModal();
        marcas[MARCA_VIDRIO_LISTO] = true;
        nucleo.current?.focus({ preventScroll: true });
      })
      .catch(() => quitar(false));

    return () => {
      cancelado = true;
      liberar();
    };
  }, []);

  useEffect(() => {
    if (ruta !== "/") cerrar.current();
  }, [ruta]);

  function golpearNucleo() {
    const rectangulo = nucleo.current?.getBoundingClientRect();
    if (rectangulo) motor.current?.presionar(rectangulo.x + rectangulo.width / 2, rectangulo.y + rectangulo.height / 2);
  }

  function alternarVibracion() {
    preferenciaVibracion.current = !preferenciaVibracion.current;
    setVibracionActiva(preferenciaVibracion.current);
  }

  return (
    <dialog
      ref={pantalla}
      className="vidrio"
      aria-labelledby="vidrio-titulo"
      aria-describedby="vidrio-pista"
      data-golpes={golpes}
      onCancel={(evento) => { evento.preventDefault(); cerrar.current(); }}
    >
      <div className="vidrio-fondo" aria-hidden="true" />
      <canvas ref={lienzo} aria-hidden="true" />
      <div className="vidrio-interfaz">
        <header className="vidrio-barra">
          <div className="vidrio-identidad"><span aria-hidden="true">IS</span>Iván Solís</div>
          <button type="button" className="vidrio-enlace" onClick={() => cerrar.current()}>
            Ir al portafolio <span aria-hidden="true">→</span>
          </button>
        </header>
        <div className="vidrio-centro">
          <button
            ref={nucleo}
            type="button"
            className="vidrio-nucleo"
            aria-label={`Toca el vidrio. ${golpes} de 3 golpes`}
            onClick={golpearNucleo}
            disabled={golpes === 3}
          >
            <span className="vidrio-nucleo-punto" aria-hidden="true" />
            <span className="vidrio-nucleo-interior" aria-hidden="true" />
          </button>
          <div className="vidrio-texto">
            <h2 id="vidrio-titulo">Descubre mi portafolio</h2>
            <p id="vidrio-pista" role="status">{PISTAS[golpes]}</p>
          </div>
          <div className="vidrio-progreso" aria-hidden="true">
            {[0, 1, 2].map((paso) => <span key={paso} className={paso < golpes ? "vidrio-paso activo" : "vidrio-paso"} />)}
            <span>{golpes} / 3</span>
          </div>
        </div>
        <footer className="vidrio-pie">
          <span>Experiencia interactiva</span>
          {admiteVibracion && (
            <button type="button" className="vidrio-enlace" aria-pressed={vibracionActiva} onClick={alternarVibracion}>
              Vibración <span aria-hidden="true">{vibracionActiva ? "activada" : "desactivada"}</span>
            </button>
          )}
          <span className="vidrio-atajo"><kbd>Esc</kbd> para entrar directamente</span>
        </footer>
      </div>
    </dialog>
  );
}
