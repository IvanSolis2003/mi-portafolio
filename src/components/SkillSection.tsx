import { SKILLS, SkillItem, contextoDe, nombreDe } from '@/constants/skills';
import { TECH } from '@/constants/tech';

function Pastilla({ item, principal }: { item: SkillItem; principal: boolean }) {
  const { Icon, color } = TECH[item.id];
  const contexto = principal ? contextoDe(item) : "";
  return (
    <li
      className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-none rounded-r-lg border bg-white/90 dark:bg-slate-800/80 ${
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
    <section className="mt-12">
      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-4 h-4 border border-blue-500/40 border-l-[3px] border-l-blue-500" aria-hidden="true"></span>
          Stack principal, con el contexto donde lo uso
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-4 h-4 border border-slate-300 dark:border-white/20 border-l-[3px] border-l-slate-300 dark:border-l-white/20" aria-hidden="true"></span>
          También he trabajado con
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILLS.map((group) => (
          <div
            key={group.category}
            className="border border-slate-200 dark:border-white/15 rounded-xl bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl p-5"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
              {group.category}
            </h3>
            <ul className="flex flex-wrap gap-2.5 mb-3">
              {group.principal.map((item) => (
                <Pastilla key={item.id} item={item} principal />
              ))}
            </ul>
            <ul className="flex flex-wrap gap-2">
              {group.secundario.map((item) => (
                <Pastilla key={item.id} item={item} principal={false} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
