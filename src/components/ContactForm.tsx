export default function ContactForm() {
  return (
    <section className="bg-slate-900/60 backdrop-blur-lg border border-white/10 text-white rounded-3xl p-8 md:p-12 shadow-2xl transition-all hover:shadow-blue-900/20">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-center text-white drop-shadow-md">¿Tienes un proyecto en mente?</h2>
        <p className="text-slate-300 text-center mb-10 text-lg">
          Estoy disponible para nuevas oportunidades como Analista Programador o proyectos de automatización.
        </p>

        {/* Usando tu ID real de Formspree: mbdanobk */}
        <form
          action="https://formspree.io/f/mbdanobk"
          method="POST"
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-300">Nombre</label>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none text-white placeholder-slate-500"
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-300">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none text-white placeholder-slate-500"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-slate-300">Mensaje</label>
            <textarea
              name="message"
              required
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all outline-none text-white resize-none placeholder-slate-500"
              placeholder="Cuéntame sobre tu proyecto o consulta..."
            ></textarea>
          </div>

          <input type="hidden" name="_subject" value="Nuevo contacto desde Portafolio Web" />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.01] active:scale-95 shadow-lg shadow-blue-600/30 border border-blue-400/30"
          >
            Enviar Mensaje
          </button>
        </form>
      </div>
    </section>
  );
}