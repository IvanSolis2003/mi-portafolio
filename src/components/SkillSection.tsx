"use client";

import { SKILLS } from '@/constants/skills';
import { TECH_ICONS } from '@/constants/tech-icons';

const CATEGORY_BORDER: Record<string, string> = {
  "Lenguajes": "border-l-blue-500",
  "Backend": "border-l-emerald-500",
  "Frontend": "border-l-violet-500",
  "Bases de Datos": "border-l-amber-500",
  "Herramientas & DevOps": "border-l-cyan-500",
  "Metodologías": "border-l-rose-500",
};

const CATEGORY_TEXT: Record<string, string> = {
  "Lenguajes": "text-blue-600 dark:text-blue-400",
  "Backend": "text-emerald-600 dark:text-emerald-400",
  "Frontend": "text-violet-600 dark:text-violet-400",
  "Bases de Datos": "text-amber-600 dark:text-amber-400",
  "Herramientas & DevOps": "text-cyan-600 dark:text-cyan-400",
  "Metodologías": "text-rose-600 dark:text-rose-400",
};

type FlatSkill = { name: string; category: string };

const ALL_SKILLS: FlatSkill[] = SKILLS.flatMap((group) =>
  group.items.map((item) => ({ name: item.name, category: group.category }))
);

const half = Math.ceil(ALL_SKILLS.length / 2);
const ROW_A = ALL_SKILLS.slice(0, half);
const ROW_B = ALL_SKILLS.slice(half);

function Chip({ name, category }: FlatSkill) {
  const Icon = TECH_ICONS[name];
  return (
    <span
      className={`mr-4 inline-flex flex-shrink-0 items-center gap-2 px-4 py-2.5 rounded-none rounded-r-lg border border-slate-200 dark:border-white/15 border-l-[3px] ${CATEGORY_BORDER[category] || "border-l-blue-500"} bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl whitespace-nowrap hover:border-slate-300 dark:hover:border-white/30 transition-colors`}
    >
      {Icon && <Icon className={`w-5 h-5 ${CATEGORY_TEXT[category] || "text-blue-500"}`} />}
      <span className="text-sm font-medium text-slate-700 dark:text-slate-100">{name}</span>
    </span>
  );
}

function MarqueeRow({ items, direction, duration }: { items: FlatSkill[]; direction: "left" | "right"; duration: number }) {
  const animation = direction === "left" ? "marquee-left" : "marquee-right";
  return (
    <div className="group flex overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div
        className="skill-marquee-track flex w-max flex-shrink-0 group-hover:[animation-play-state:paused]"
        style={{ animation: `${animation} ${duration}s linear infinite` }}
      >
        {[...items, ...items].map((skill, i) => (
          <Chip key={`${skill.name}-${i}`} {...skill} />
        ))}
      </div>
    </div>
  );
}

export default function SkillSection() {
  return (
    <section className="mt-12">
      <div className="flex flex-col gap-4">
        <MarqueeRow items={ROW_A} direction="left" duration={45} />
        <MarqueeRow items={ROW_B} direction="right" duration={40} />
      </div>

      {/* Leyenda de categorías */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        {SKILLS.map((group) => (
          <span key={group.category} className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className={`inline-block w-2.5 h-2.5 rounded-full ${(CATEGORY_BORDER[group.category] || "border-l-blue-500").replace("border-l-", "bg-")}`}></span>
            {group.category}
          </span>
        ))}
      </div>
    </section>
  );
}
