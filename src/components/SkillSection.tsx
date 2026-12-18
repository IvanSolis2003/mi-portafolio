import { SKILLS, SkillItem, contextoDe, nombreDe } from '@/constants/skills';
import { TECH } from '@/constants/tech';

function Pastilla({ item, principal }: { item: SkillItem; principal: boolean }) {
  const { Icon, color } = TECH[item.id];
  const contexto = principal ? contextoDe(item) : "";
  return (
    <li
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-none rounded-r-lg border bg-white/90 dark:bg-slate-800/80 ${
        principal
          ? "border-blue-500/40 border-l-[3px] border-l-blue-500"
          : "border-slate-200 dark:border-white/10 border-l-[3px] border-l-slate-300 dark:border-l-white/20"
      }`}
    >
      <Icon
        aria-hidden="true"
        className={color ? "w-5 h-5 flex-shrink-0" : "w-5 h-5 flex-shrink-0 text-slate-800 dark:text-white"}
        style={color ? { color } : undefined}
      />
      <span className="flex flex-col leading-tight">
        <span className={`text-sm font-medium ${principal ? "text-slate-800 dark:text-slate-100" : "text-slate-500 dark:text-slate-400"}`}>
          {nombreDe(item)}
        </span>
        {contexto && <span className="text-[11px] text-slate-500 dark:text-slate-400">{contexto}</span>}
      </span>
    </li>
  );
}

export default function SkillSection() {
  return (
    <div>
      <p className="text-slate-600 dark:text-slate-300 mb-6 text-sm">
        Tecnologías que utilizo en proyectos y en el desarrollo profesional.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-start">
        {SKILLS.map((group) => (
          <div
            key={group.category}
            className="border border-slate-200 dark:border-white/15 rounded-xl bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl p-4 md:p-5"
          >
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              {group.category}
            </h3>
            <ul aria-label="Stack principal" className="flex flex-wrap gap-2">
              {group.principal.map((item) => (
                <Pastilla key={item.id} item={item} principal />
              ))}
            </ul>
            {group.secundario.length > 0 && (
              <details className="mt-3 border-t border-slate-200 dark:border-white/10 pt-2">
                <summary className="cursor-pointer min-h-11 py-3 text-sm font-medium text-blue-700 dark:text-blue-400">
                  Más tecnologías ({group.secundario.length})
                </summary>
                <ul aria-label="Otras tecnologías" className="flex flex-wrap gap-2 mt-1">
                  {group.secundario.map((item) => (
                    <Pastilla key={item.id} item={item} principal={false} />
                  ))}
                </ul>
              </details>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
