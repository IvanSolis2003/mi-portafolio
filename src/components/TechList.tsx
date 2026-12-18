import { TECH, techDeEtiqueta } from "../constants/tech";
import TechIcon from "./TechIcon";

export default function TechList({
  tags,
  className = "",
  mostrarEtiquetas = false,
}: {
  tags: string[];
  className?: string;
  mostrarEtiquetas?: boolean;
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => {
        const id = techDeEtiqueta(tag);
        if (mostrarEtiquetas) {
          const tecnologia = id ? TECH[id] : undefined;
          const Icon = tecnologia?.Icon;

          return (
            <span key={tag} className="inline-flex items-center gap-1.5 px-2 py-1 border border-blue-600/40 dark:border-blue-400/50 rounded-md bg-slate-50 dark:bg-white/5 text-xs font-medium text-slate-700 dark:text-slate-200">
              {Icon && (
                <Icon aria-hidden="true" className="w-4 h-4 shrink-0" style={tecnologia?.color ? { color: tecnologia.color } : undefined} />
              )}
              {tag}
            </span>
          );
        }
        if (id) return <TechIcon key={tag} id={id} etiqueta={tag} />;
        return (
          <span key={tag} className="inline-flex h-10 items-center px-2.5 border border-slate-200 dark:border-white/15 rounded-md text-[11px] font-bold uppercase text-slate-600 dark:text-slate-300">
            {tag}
          </span>
        );
      })}
    </div>
  );
}
