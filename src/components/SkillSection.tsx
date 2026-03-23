import { SKILLS, SkillItem } from '@/constants/skills';

const LEVEL_LABELS = { 1: "Básico", 2: "Intermedio", 3: "Avanzado" };
const LEVEL_COLORS = {
  1: "bg-slate-300 dark:bg-slate-600",
  2: "bg-blue-400 dark:bg-blue-500",
  3: "bg-blue-600 dark:bg-blue-400",
};
const LEVEL_TEXT = {
  1: "text-slate-500 dark:text-slate-400",
  2: "text-blue-500 dark:text-blue-400",
  3: "text-blue-600 dark:text-blue-300",
};

function SkillBadge({ skill }: { skill: SkillItem }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 dark:border-white/5 last:border-0">
      <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">{skill.name}</span>
      <div className="flex items-center gap-2 flex-shrink-0">
        <div className="flex gap-1">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${i <= skill.level ? LEVEL_COLORS[skill.level] : "bg-slate-200 dark:bg-white/10"}`}
            />
          ))}
        </div>
        <span className={`text-[10px] font-bold uppercase tracking-wide w-16 text-right ${LEVEL_TEXT[skill.level]}`}>
          {LEVEL_LABELS[skill.level]}
        </span>
      </div>
    </div>
  );
}

export default function SkillSection() {
  return (
    <section className="mt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((group) => (
          <div
            key={group.category}
            className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 rounded-2xl border border-slate-200 dark:border-white/15 shadow-xl hover:border-blue-500/30 hover:shadow-blue-900/20 transition-all duration-300"
          >
            <h3 className="font-bold text-blue-600 dark:text-blue-400 text-sm uppercase tracking-wider mb-4">
              {group.category}
            </h3>
            <div className="space-y-0.5">
              {group.items.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
