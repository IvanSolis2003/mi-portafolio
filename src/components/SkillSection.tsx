import { SKILLS } from '@/constants/skills';

export default function SkillSection() {
  return (
    <section className="mt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILLS.map((group) => (
          <div key={group.category} className="bg-white/5 backdrop-blur-md p-5 rounded-xl border border-white/10 shadow-lg">
            <h3 className="font-bold text-blue-400 mb-4 text-sm uppercase tracking-wider">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span key={skill} className="bg-white/10 text-slate-100 px-3 py-1.5 rounded-md text-xs border border-white/10 font-medium">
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