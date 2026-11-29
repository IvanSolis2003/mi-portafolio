"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { enviarContacto } from "@/lib/chatbot/cliente";
import { useTextos } from "@/lib/chatbot/i18n";
import { obtenerSesion } from "@/lib/chatbot/sesion";
import { CampoContacto, DatosContacto, LIMITES_CONTACTO, erroresContacto } from "@/lib/chatbot/validacion";
import BotonesContacto from "./BotonesContacto";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, CAMPO } from "./estilos";

const VACIO: DatosContacto = { nombre: "", email: "", motivo: "" };

const CAMPOS = [
  { nombre: "nombre", tipo: "text", autocompletar: "name" },
  { nombre: "email", tipo: "email", autocompletar: "email" },
  { nombre: "motivo", tipo: "area", autocompletar: "off" },
] as const;

export default function FormularioContacto({
  onEnviado,
  onCancelar,
}: {
  onEnviado: (email: string) => void;
  onCancelar: () => void;
}) {
  const textos = useTextos();
  const base = useId();
  const formulario = useRef<HTMLFormElement>(null);
  const [datos, setDatos] = useState(VACIO);
  const [trampa, setTrampa] = useState("");
  const [errores, setErrores] = useState<CampoContacto[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [fallido, setFallido] = useState(false);

  useEffect(() => {
    formulario.current?.scrollIntoView({ block: "nearest" });
    if (!window.matchMedia("(pointer: coarse)").matches) formulario.current?.querySelector("input")?.focus();
  }, []);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;
    const invalidos = erroresContacto(datos);
    setErrores(invalidos);
    if (invalidos.length) {
      document.getElementById(`${base}-${invalidos[0]}`)?.focus();
      return;
    }
    setEnviando(true);
    setFallido(false);
    const email = datos.email.trim();
    const correcto = await enviarContacto({ ...datos, sessionId: obtenerSesion(), website: trampa });
    if (correcto) {
      onEnviado(email);
      return;
    }
    setEnviando(false);
    setFallido(true);
  }

  return (
    <form
      ref={formulario}
      onSubmit={enviar}
      noValidate
      aria-label={textos.dejarDatos}
      className="chat-mensaje relative flex flex-shrink-0 flex-col gap-3 rounded-r-[14px] border-l-[3px] border-cyan-600 bg-slate-100 p-3.5 dark:border-cyan-400 dark:bg-white/[0.07]"
    >
      {CAMPOS.map(({ nombre, tipo, autocompletar }) => {
        const id = `${base}-${nombre}`;
        const invalido = errores.includes(nombre);
        const comunes = {
          id,
          name: nombre,
          value: datos[nombre],
          maxLength: LIMITES_CONTACTO[nombre].maximo,
          autoComplete: autocompletar,
          disabled: enviando,
          required: true,
          "aria-invalid": invalido,
          "aria-describedby": invalido ? `${id}-error` : undefined,
          className: CAMPO,
          onChange: (cambio: { target: { value: string } }) => {
            const { value } = cambio.target;
            setDatos((previos) => ({ ...previos, [nombre]: value }));
            setErrores((previos) => previos.filter((campo) => campo !== nombre));
          },
        };
        return (
          <div key={nombre} className="flex flex-col gap-1">
            <label htmlFor={id} className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {textos.formulario.campos[nombre]}
            </label>
            {tipo === "area" ? <textarea {...comunes} rows={3} /> : <input {...comunes} type={tipo} />}
            {invalido && (
              <p id={`${id}-error`} className="text-xs font-semibold text-red-700 dark:text-red-300">
                {textos.formulario.errores[nombre]}
              </p>
            )}
          </div>
        );
      })}

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input
          type="text"
          name="website"
          value={trampa}
          onChange={(cambio) => setTrampa(cambio.target.value)}
          tabIndex={-1}
          autoComplete="off"
          data-lpignore="true"
          data-1p-ignore="true"
        />
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button type="submit" disabled={enviando} className={`${BOTON_PRINCIPAL} disabled:opacity-70`}>
          {enviando && (
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none"
            />
          )}
          {enviando ? textos.formulario.enviando : textos.formulario.enviar}
        </button>
        <button type="button" onClick={onCancelar} disabled={enviando} className={`${BOTON_SECUNDARIO} disabled:opacity-60`}>
          {textos.formulario.cancelar}
        </button>
      </div>
      <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-400">{textos.formulario.privacidad}</p>

      {fallido && (
        <div role="alert" className="flex flex-col gap-2.5 border-t border-slate-300 pt-3 dark:border-white/15">
          <p className="text-xs font-semibold text-amber-800 dark:text-amber-200">{textos.formulario.fallo}</p>
          <div className="flex flex-wrap gap-2.5">
            <BotonesContacto />
          </div>
        </div>
      )}
    </form>
  );
}
