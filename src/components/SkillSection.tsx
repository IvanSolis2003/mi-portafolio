"use client";

import { SKILLS } from '@/constants/skills';
import { TECH_ICONS, BRAND_COLORS } from '@/constants/tech-icons';

type Item = { name: string };

function Chip({ name }: Item) {
  const Icon = TECH_ICONS[name];
  const brand = BRAND_COLORS[name];
  return (
    <span className="mr-3 inline-flex flex-shrink-0 items-center gap-2 px-4 py-2.5 rounded-none rounded-r-lg border border-slate-200 dark:border-white/15 border-l-[3px] border-l-slate-300 dark:border-l-white/20 bg-white/90 dark:bg-slate-800/80 backdrop-blur-xl whitespace-nowrap">
      {Icon && (
        <Icon
          className={brand ? "w-5 h-5" : "w-5 h-5 text-slate-800 dark:text-white"}
          style={brand ? { color: brand } : undefined}
        />
      )}
      <span className="text-sm font-medium text-slate-700 dark:text-slate-100">{name}</span>
    </span>
  );
}

function CategoryMarquee({ items, direction }: { items: Item[]; direction: "left" | "right" }) {
  // Repite los items hasta llenar el ancho, luego duplica para el loop sin cortes.
  const reps = Math.max(2, Math.ceil(12 / items.length));
  const half = Array.from({ length: reps }, () => items).flat();
  const halfCount = half.length;
  const duration = Math.max(45, halfCount * 4.5);
  const animation = direction === "left" ? "marquee-left" : "marquee-right";

  return (
    <div
      className="group flex overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]"
      aria-hidden="true"
    >
      <div
        className="skill-marquee-track flex w-max flex-shrink-0 group-hover:[animation-play-state:paused]"
        style={{ animation: `${animation} ${duration}s linear infinite` }}
      >
        {[...half, ...half].map((skill, i) => (
          <Chip key={`${skill.name}-${i}`} name={skill.name} />
        ))}
      </div>
    </div>
  );
}

export default function SkillSection() {
  return (
    <section className="mt-12 space-y-6">
      {SKILLS.map((group, idx) => (
        <div key={group.category}>
          <div className="flex items-center gap-3 mb-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 whitespace-nowrap">
              {group.category}
            </h3>
            <div className="h-px flex-1 bg-slate-200 dark:bg-white/10"></div>
          </div>
          {/* Lista accesible para lectores de pantalla (el carrusel es decorativo) */}
          <span className="sr-only">{group.items.map((i) => i.name).join(', ')}</span>
          <CategoryMarquee items={group.items} direction={idx % 2 === 0 ? "left" : "right"} />
        </div>
      ))}
    </section>
  );
}
