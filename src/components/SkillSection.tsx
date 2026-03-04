import { SKILLS } from '@/constants/skills';

export default function SkillSection() {
  return (
    <section className="mt-16">
      <h2 className="text-3xl font-bold text-slate-900 mb-8">Habilidades y Formación</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {SKILLS.map((group) => (
          <div key={group.category} className="bg-white p-5 rounded-lg border border-slate-100 shadow-sm">
            <h3 className="font-bold text-blue-600 mb-3 text-sm uppercase tracking-wider">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span key={skill} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs">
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