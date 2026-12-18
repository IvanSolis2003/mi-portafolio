"use client";

import { useState, FormEvent } from "react";
import { CONTACTO } from "@/constants/contacto";
import EmailCopy from "./EmailCopy";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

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
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-lg border border-slate-200 dark:border-white/10 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl p-8 md:p-12 transition-all hover:border-slate-300 dark:hover:border-white/20 hover:border-l-blue-500">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center text-slate-900 dark:text-white">¿Tienes un proyecto en mente?</h2>
        <p className="text-slate-600 dark:text-slate-300 text-center mb-10 text-lg">
          Estoy disponible para nuevas oportunidades como Analista Programador o proyectos de automatización.
        </p>

        <p className="sr-only" role="status">
          {status === "sending" ? "Enviando mensaje" : status === "success" ? "Mensaje enviado con éxito" : status === "error" ? "Hubo un error al enviar el mensaje" : ""}
        </p>

        {status === "success" && (
          <div className="mb-8 bg-transparent border border-emerald-400/30 rounded-none p-4 text-center animate-fade-in">
            <p className="text-emerald-600 dark:text-emerald-300 font-semibold">✅ ¡Mensaje enviado con éxito!</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Gracias por contactarme, te responderé pronto.</p>
          </div>
        )}

        {status === "error" && (
          <div className="mb-8 bg-transparent border border-red-400/30 rounded-none p-4 text-center">
            <p className="text-red-600 dark:text-red-300 font-semibold">❌ Hubo un error al enviar el mensaje.</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Por favor, intenta nuevamente.</p>
          </div>
        )}

        <EmailCopy />

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="contacto-nombre" className="block text-sm font-semibold mb-2 text-slate-600 dark:text-slate-300">Nombre</label>
              <input
                id="contacto-nombre"
                type="text"
                name="name"
                autoComplete="name"
                required
                className="w-full bg-transparent border border-slate-500 dark:border-slate-500 rounded-none px-4 py-3 focus:border-blue-600 dark:focus:border-blue-400 transition-colors duration-150 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label htmlFor="contacto-correo" className="block text-sm font-semibold mb-2 text-slate-600 dark:text-slate-300">Correo electrónico</label>
              <input
                id="contacto-correo"
                type="email"
                name="email"
                autoComplete="email"
                required
                className="w-full bg-transparent border border-slate-500 dark:border-slate-500 rounded-none px-4 py-3 focus:border-blue-600 dark:focus:border-blue-400 transition-colors duration-150 text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="contacto-mensaje" className="block text-sm font-semibold mb-2 text-slate-600 dark:text-slate-300">Mensaje</label>
            <textarea
              id="contacto-mensaje"
              name="message"
              required
              rows={4}
              className="w-full bg-transparent border border-slate-500 dark:border-slate-500 rounded-none px-4 py-3 focus:border-blue-600 dark:focus:border-blue-400 transition-colors duration-150 text-slate-900 dark:text-white resize-none placeholder:text-slate-600 dark:placeholder:text-slate-400"
              placeholder="Cuéntame sobre tu proyecto o consulta..."
            ></textarea>
          </div>

          <input type="hidden" name="_subject" value="Nuevo contacto desde Portafolio Web" />

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-transparent text-blue-700 dark:text-blue-400 font-bold py-4 rounded-none border border-blue-500 shadow-[3px_3px_0px_rgb(59,130,246)] hover:shadow-[4px_4px_0px_rgb(59,130,246)] hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.5)] active:shadow-[1px_1px_0px_rgb(59,130,246)] active:translate-x-px active:translate-y-px transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Enviando..." : "Enviar Mensaje"}
          </button>
        </form>

        {/* Separador */}
        <div className="flex items-center gap-4 my-10" aria-hidden="true">
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/10"></div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">o</span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/10"></div>
        </div>

        {/* Invitación a iasmtech.com */}
        <a
          href="https://iasmtech.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group block relative overflow-hidden border border-slate-200 dark:border-white/10 border-l-[3px] border-l-emerald-500 rounded-none rounded-r-xl bg-gradient-to-br from-emerald-50/60 to-white dark:from-emerald-500/10 dark:to-slate-900/40 backdrop-blur-lg p-8 transition-all duration-300 hover:border-emerald-400/50 hover:border-l-emerald-500 hover:drop-shadow-[0_0_16px_rgba(16,185,129,0.15)]"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6 md:justify-between">
            <div className="flex-1">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Mis Servicios
              </span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                ¿Buscas una solución digital para tu negocio?
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                En <strong className="text-slate-900 dark:text-white">iasmtech</strong> desarrollo sitios web, tiendas online, aplicaciones y automatizaciones a medida para PYMES y emprendedores del Maule.
              </p>
            </div>
            <span className="flex-shrink-0 inline-flex items-center gap-2 self-start md:self-center bg-transparent text-emerald-600 dark:text-emerald-400 font-bold px-6 py-3.5 rounded-none border border-emerald-500 shadow-[3px_3px_0px_rgb(16,185,129)] group-hover:shadow-[4px_4px_0px_rgb(16,185,129)] group-active:shadow-[1px_1px_0px_rgb(16,185,129)] transition-all duration-200 whitespace-nowrap">
              Visitar iasmtech.com
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
