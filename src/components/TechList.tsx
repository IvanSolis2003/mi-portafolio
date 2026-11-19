import { techDeEtiqueta } from "../constants/tech";
import TechIcon from "./TechIcon";

export default function TechList({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => {
        const id = techDeEtiqueta(tag);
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
