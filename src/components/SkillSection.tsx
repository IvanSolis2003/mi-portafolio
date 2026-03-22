import { SKILLS } from '@/constants/skills';

export default function SkillSection() {
  return (
    <section className="mt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((group) => (
          <div
            key={group.category}
            className="bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl p-6 rounded-2xl border border-slate-200 dark:border-white/15 shadow-xl hover:border-blue-500/30 hover:shadow-blue-900/20 transition-all duration-300 group"
          >
            <div className="mb-5">
              <h3 className="font-bold text-blue-600 dark:text-blue-400 text-sm uppercase tracking-wider">
                {group.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-100 px-3 py-1.5 rounded-lg text-xs border border-slate-200 dark:border-white/10 font-medium hover:bg-blue-500/20 hover:border-blue-400/30 hover:text-blue-700 dark:hover:text-white transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
