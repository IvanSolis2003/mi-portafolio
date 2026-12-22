import { PARAMETRO_REPETIR } from "@/lib/vidrio/activacion";

export default function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 py-12">
      <div className="max-w-6xl mx-auto px-8 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} — Iván Solís. Construido con Next.js, TypeScript y Tailwind CSS.
        </p>
        <p className="text-xs mt-2 text-slate-600 dark:text-slate-400">
          Talca, Región del Maule, Chile.
        </p>
        <p className="text-xs mt-2 text-slate-600 dark:text-slate-400">
          Indicadores del <a href="https://www.bcentral.cl" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-700 dark:hover:text-blue-400">Banco Central de Chile</a>, consultados con <a href="https://github.com/IvanSolis2003/chile-mcp" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-700 dark:hover:text-blue-400">chile-mcp</a>. Clima según tu conexión, de <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-700 dark:hover:text-blue-400">Open-Meteo</a>.
        </p>
        <a
          href={`/?${PARAMETRO_REPETIR}=1`}
          className="inline-flex items-center min-h-11 text-xs mt-2 text-blue-700 dark:text-blue-400 hover:underline motion-reduce:hidden"
        >
          Repetir bienvenida
        </a>
        <p className="text-xs mt-4 text-slate-600 dark:text-slate-400">
          Desarrollado con <span className="text-red-500" aria-label="amor" role="img">❤️</span> por{" "}
          <a
            href="https://iasmtech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-10 font-semibold text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:underline transition-colors"
          >
            iasmtech.com
          </a>
        </p>
      </div>
    </footer>
  );
}
