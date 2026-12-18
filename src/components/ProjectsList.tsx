import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "../constants/projects";
import TechList from "./TechList";

const destacados = PROJECTS.flatMap((proyecto) =>
  proyecto.destacado ? [{ proyecto, destacado: proyecto.destacado }] : []
).sort((a, b) => a.destacado.orden - b.destacado.orden);

export default function ProjectsList() {
  return (
    <div>
      <p className="mb-6 text-slate-600 dark:text-slate-300">
        Una selección de aplicaciones y automatizaciones con distintos desafíos técnicos.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {destacados.map(({ proyecto, destacado }) => {
          const imagen = destacado.imagen ?? proyecto.image;
          const enlace = "/proyectos/" + proyecto.slug;

          return (
            <li
              key={proyecto.slug}
              className="border border-slate-200 dark:border-white/15 border-l-[3px] border-l-blue-500 rounded-none rounded-r-xl hover:border-slate-300 dark:hover:border-white/25 hover:border-l-blue-500 transition-all duration-300 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl flex flex-col overflow-hidden"
            >
              {imagen && (
                <Link
                  href={enlace}
                  aria-label={"Ver caso de estudio de " + destacado.titulo}
                  className="relative block aspect-[16/9] bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/10"
                >
                  <Image
                    src={imagen}
                    alt={"Captura de " + destacado.titulo}
                    fill
                    sizes="(max-width: 767px) calc(100vw - 64px), (max-width: 1152px) calc(50vw - 44px), 532px"
                    className="object-contain"
                  />
                </Link>
              )}

              <div className="flex flex-col flex-1 gap-3 p-5 md:p-6">
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-slate-400">
                  {proyecto.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  <Link href={enlace} className="hover:text-blue-700 dark:hover:text-blue-400 transition-colors">
                    {destacado.titulo}
                  </Link>
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {destacado.descripcion}
                </p>
                <TechList tags={destacado.tecnologias} mostrarEtiquetas />

                <div className="mt-auto pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href={enlace}
                    aria-label={"Ver caso de estudio de " + destacado.titulo}
                    className="inline-flex items-center gap-2 min-h-11 px-3 py-2 text-sm font-bold border border-blue-500 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-white/5 transition-colors"
                  >
                    Ver caso de estudio <span aria-hidden="true">→</span>
                  </Link>
                  {proyecto.demo && (
                    <a
                      href={proyecto.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={"Ver demo de " + destacado.titulo}
                      className="inline-flex items-center gap-1.5 min-h-11 text-sm font-semibold text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Ver demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex justify-center">
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-2 min-h-11 bg-blue-600 text-white px-7 py-3 rounded-none font-bold border border-blue-500 shadow-[3px_3px_0px_rgb(29,78,216)] hover:bg-blue-700 hover:shadow-[4px_4px_0px_rgb(29,78,216)] active:shadow-[1px_1px_0px_rgb(29,78,216)] active:translate-x-px active:translate-y-px transition-all duration-200"
        >
          Ver los {PROJECTS.length} proyectos
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
