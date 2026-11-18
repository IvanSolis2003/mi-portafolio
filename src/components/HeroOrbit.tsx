import Image from "next/image";
import { TECH, TechId } from "../constants/tech";

const RUTA_A = "M351.9 119.2A172 108 -28 0 1 48.1 280.8A172 108 -28 0 1 351.9 119.2Z";
const RUTA_B = "M339.5 274.2A158 100 28 0 1 60.5 125.8A158 100 28 0 1 339.5 274.2Z";

const ICONOS: { id: TechId; orbita: "a" | "b"; o: string; delay: string }[] = [
  { id: "next", orbita: "a", o: "8%", delay: "0s" },
  { id: "typescript", orbita: "a", o: "41%", delay: "-13.3s" },
  { id: "nodejs", orbita: "a", o: "74%", delay: "-26.6s" },
  { id: "aws", orbita: "b", o: "20%", delay: "-7s" },
  { id: "graphql", orbita: "b", o: "53%", delay: "-22.3s" },
  { id: "n8n", orbita: "b", o: "86%", delay: "-37.6s" },
];

export default function HeroOrbit() {
  return (
    <div
      className="orbit-wrap"
      role="img"
      aria-label="Foto de Iván rodeada de iconos de Next.js, TypeScript, Node.js, AWS, GraphQL y n8n"
    >
      <div className="orbit-stage">
        <svg className="absolute inset-0" width="400" height="400" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <circle cx="200" cy="200" r="128" stroke="rgba(59,130,246,0.18)" strokeWidth="1" />
          <path d={RUTA_A} stroke="rgba(59,130,246,0.5)" strokeWidth="1.5" strokeDasharray="5 7" />
          <path d={RUTA_B} stroke="rgba(59,130,246,0.5)" strokeWidth="1.5" strokeDasharray="5 7" />
        </svg>

        <div className="absolute left-[108px] top-[108px] w-[184px] h-[184px] rounded-full overflow-hidden border-4 border-blue-500/50">
          <Image
            src="/avatar.jpg"
            alt="Iván Solís"
            width={368}
            height={368}
            sizes="184px"
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div aria-hidden="true">
          {ICONOS.map(({ id, orbita, o, delay }) => {
            const { Icon, color } = TECH[id];
            return (
              <span
                key={id}
                className={`orbit-tile orbit-${orbita} border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-800 shadow-md`}
                style={{ "--o": o, animationDelay: delay } as React.CSSProperties}
              >
                <Icon
                  className={color ? "w-6 h-6" : "w-6 h-6 text-slate-900 dark:text-white"}
                  style={color ? { color } : undefined}
                />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
