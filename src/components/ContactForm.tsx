"use client";

import { useState, FormEvent } from "react";
import { CONTACTO } from "@/constants/contacto";
import EmailCopy from "./EmailCopy";

const MOTIVOS_CONTACTO = [
  { etiqueta: "Oportunidad laboral", ayuda: "Cuéntame sobre el cargo, el equipo o la oportunidad..." },
  { etiqueta: "Proyecto o automatización", ayuda: "Cuéntame qué quieres desarrollar o automatizar..." },
  { etiqueta: "Otra consulta", ayuda: "Cuéntame cómo puedo ayudarte..." },
];

const ESTILO_CAMPO = "w-full min-w-0 min-h-11 bg-slate-50 dark:bg-slate-950/40 border border-slate-400 dark:border-slate-500 rounded-md px-3 py-2.5 text-base text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 focus:border-blue-600 dark:focus:border-blue-400 transition-colors duration-150";
const ESTILO_ETIQUETA = "block mb-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [motivo, setMotivo] = useState("");
  const motivoSeleccionado = MOTIVOS_CONTACTO.find((opcion) => opcion.etiqueta === motivo);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(CONTACTO.formulario, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        setMotivo("");
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="titulo-contacto" className="mx-auto max-w-[1010px] grid grid-cols-1 gap-y-4 md:grid-cols-[minmax(0,0.83fr)_minmax(0,1.17fr)] md:gap-x-6 lg:gap-x-11 md:items-start max-md:-ml-4 max-md:mr-10 max-[359px]:-ml-5 max-[359px]:mr-[34px]">
      <div className="min-w-0 md:col-start-1 md:row-start-1 md:pt-2">
        <h2 id="titulo-contacto" className="text-[28px] md:text-3xl lg:text-[38px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white mb-4">Hablemos de tu proyecto.</h2>
        <p className="max-w-[36ch] text-[15px] md:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Estoy disponible para oportunidades laborales y proyectos de desarrollo web o automatización.
        </p>
      </div>

      <section aria-labelledby="titulo-formulario" className="min-w-0 md:col-start-2 md:row-start-1 md:row-span-3 bg-white/90 dark:bg-slate-900/60 backdrop-blur-lg border border-slate-200 dark:border-white/10 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl p-4 md:p-5 lg:p-6 self-start">
        <h3 id="titulo-formulario" className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Envíame un mensaje</h3>

        <p className="sr-only" role="status">
          {status === "sending" ? "Enviando mensaje" : status === "success" ? "Mensaje enviado con éxito" : status === "error" ? "Hubo un error al enviar el mensaje" : ""}
        </p>

        {status === "success" && (
          <div className="mb-4 border border-emerald-400/40 rounded-md p-3">
            <p className="text-emerald-700 dark:text-emerald-300 font-semibold">¡Mensaje enviado con éxito!</p>
            <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">Gracias por contactarme, te responderé pronto.</p>
          </div>
        )}

        {status === "error" && (
          <div className="mb-4 border border-red-400/40 rounded-md p-3">
            <p className="text-red-700 dark:text-red-300 font-semibold">Hubo un error al enviar el mensaje.</p>
            <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">Por favor, intenta nuevamente.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} aria-labelledby="titulo-formulario" className="space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="min-w-0">
              <label htmlFor="contacto-nombre" className={ESTILO_ETIQUETA}>Nombre</label>
              <input
                id="contacto-nombre"
                type="text"
                name="name"
                autoComplete="name"
                required
                className={ESTILO_CAMPO}
                placeholder="Tu nombre"
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="contacto-correo" className={ESTILO_ETIQUETA}>Correo electrónico</label>
              <input
                id="contacto-correo"
                type="email"
                name="email"
                autoComplete="email"
                required
                className={ESTILO_CAMPO}
                placeholder="tu@email.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contacto-motivo" className={ESTILO_ETIQUETA}>
              Motivo de contacto <span className="font-normal text-slate-600 dark:text-slate-400">(opcional)</span>
            </label>
            <select
              id="contacto-motivo"
              name="motivo"
              value={motivo}
              onChange={(evento) => setMotivo(evento.target.value)}
              className={ESTILO_CAMPO}
            >
              <option value="">Selecciona un motivo</option>
              {MOTIVOS_CONTACTO.map((opcion) => <option key={opcion.etiqueta} value={opcion.etiqueta}>{opcion.etiqueta}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="contacto-mensaje" className={ESTILO_ETIQUETA}>Mensaje</label>
            <textarea
              id="contacto-mensaje"
              name="message"
              required
              rows={3}
              className={ESTILO_CAMPO + " min-h-24 resize-y"}
              placeholder={motivoSeleccionado?.ayuda ?? "Cuéntame sobre tu proyecto o consulta..."}
            />
          </div>

          <input type="hidden" name="_subject" value={motivoSeleccionado ? "Nuevo contacto desde Portafolio Web - " + motivoSeleccionado.etiqueta : "Nuevo contacto desde Portafolio Web"} />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-3 w-full md:w-auto min-h-11 px-5 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-none rounded-r-md border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-700 active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Enviando..." : "Enviar mensaje"}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </form>
      </section>

      <div className="min-w-0 md:col-start-1 md:row-start-2">
        <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">Contacto directo</h3>
        <EmailCopy />
        <a
          href={CONTACTO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-11 mt-2 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline"
        >
          LinkedIn · Perfil profesional <span aria-hidden="true">↗</span>
        </a>
      </div>

      <a
        href="https://iasmtech.com"
        target="_blank"
        rel="noopener noreferrer"
        className="group min-w-0 md:col-start-1 md:row-start-3 block border border-emerald-200 dark:border-emerald-500/30 border-l-[3px] border-l-emerald-500 rounded-none rounded-r-xl bg-emerald-50 dark:bg-emerald-950/40 p-4 transition-colors hover:border-emerald-500"
      >
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">¿Buscas una solución digital para tu negocio?</h3>
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">En <strong className="text-slate-900 dark:text-white">iasmtech</strong> desarrollo sitios web, aplicaciones y automatizaciones para PYMEs y emprendedores del Maule.</p>
        <span className="inline-flex items-center gap-2 min-h-11 mt-2 text-sm font-bold text-emerald-700 dark:text-emerald-300 group-hover:underline">
          Visitar iasmtech.com <span aria-hidden="true">↗</span>
        </span>
      </a>
    </section>
  );
}
