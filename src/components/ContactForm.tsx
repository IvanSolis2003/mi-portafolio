"use client";

import { useState, FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mbdanobk", {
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
    <section className="bg-white/80 dark:bg-slate-900/60 backdrop-blur-lg border border-slate-200 dark:border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl transition-all hover:shadow-blue-900/20">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center text-slate-900 dark:text-white drop-shadow-md">¿Tienes un proyecto en mente?</h2>
        <p className="text-slate-600 dark:text-slate-300 text-center mb-10 text-lg">
          Estoy disponible para nuevas oportunidades como Analista Programador o proyectos de automatización.
        </p>

        {status === "success" && (
          <div className="mb-8 bg-emerald-500/15 border border-emerald-400/30 rounded-xl p-4 text-center animate-fade-in">
            <p className="text-emerald-600 dark:text-emerald-300 font-semibold">✅ ¡Mensaje enviado con éxito!</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Gracias por contactarme, te responderé pronto.</p>
          </div>
        )}

        {status === "error" && (
          <div className="mb-8 bg-red-500/15 border border-red-400/30 rounded-xl p-4 text-center">
            <p className="text-red-600 dark:text-red-300 font-semibold">❌ Hubo un error al enviar el mensaje.</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Por favor, intenta nuevamente.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-600 dark:text-slate-300">Nombre</label>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-600 dark:text-slate-300">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-600 dark:text-slate-300">Mensaje</label>
            <textarea
              name="message"
              required
              rows={4}
              className="w-full bg-slate-50 dark:bg-white/5 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none text-slate-900 dark:text-white resize-none placeholder-slate-400 dark:placeholder-slate-500"
              placeholder="Cuéntame sobre tu proyecto o consulta..."
            ></textarea>
          </div>

          <input type="hidden" name="_subject" value="Nuevo contacto desde Portafolio Web" />

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.01] active:scale-95 shadow-lg shadow-blue-600/30 border border-blue-400/30 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {status === "sending" ? "Enviando..." : "Enviar Mensaje"}
          </button>
        </form>
      </div>
    </section>
  );
}
