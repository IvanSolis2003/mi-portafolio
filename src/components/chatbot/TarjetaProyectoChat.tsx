import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/constants/projects";
import { useTextos } from "@/lib/chatbot/i18n";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO } from "./estilos";

const MAX_TECNOLOGIAS = 4;

export default function TarjetaProyectoChat({ proyecto, onVer }: { proyecto: Project; onVer: () => void }) {
  const textos = useTextos();

  return (
    <article className="flex-shrink-0 overflow-hidden rounded-r-xl border border-l-[3px] border-slate-200 border-l-blue-500 bg-white/90 dark:border-white/15 dark:border-l-blue-500 dark:bg-slate-800/80">
      {proyecto.image && (
        <div className="relative h-[120px] border-b border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
          <Image src={proyecto.image} alt="" fill sizes="(max-width: 639px) 100vw, 340px" className="object-cover" />
        </div>
      )}
      <div className="space-y-2 p-3">
        <h3 className="text-sm font-bold leading-snug text-slate-900 dark:text-white">{proyecto.title}</h3>
        <p className="line-clamp-1 text-xs text-slate-600 dark:text-slate-300">{proyecto.description}</p>
        <ul className="flex flex-wrap gap-1.5">
          {proyecto.tags.slice(0, MAX_TECNOLOGIAS).map((tecnologia) => (
            <li
              key={tecnologia}
              className="rounded-md border border-slate-200 px-2 py-1 text-[10px] font-bold uppercase text-slate-600 dark:border-white/15 dark:text-slate-300"
            >
              {tecnologia}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link href={`/proyectos/${proyecto.slug}`} onClick={onVer} className={BOTON_PRINCIPAL}>
            {textos.verProyecto}
          </Link>
          {proyecto.demo && (
            <a href={proyecto.demo} target="_blank" rel="noopener noreferrer" className={BOTON_SECUNDARIO}>
              {textos.demo} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
