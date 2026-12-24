import { PROJECTS } from "./projects";
import { TECH, TechId, techDeEtiqueta } from "./tech";

export interface SkillItem {
  id: TechId;
  etiqueta?: string;
  nota?: string;
  contarProyectos?: boolean;
}

export interface SkillGroup {
  category: string;
  principal: SkillItem[];
  secundario: SkillItem[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: "Lenguajes",
    principal: [
      { id: "typescript", contarProyectos: true, nota: "HazloÁgil" },
      { id: "javascript" },
    ],
    secundario: [{ id: "php" }, { id: "python" }, { id: "java" }, { id: "rust", nota: "chile-mcp · en aprendizaje" }],
  },
  {
    category: "Frontend",
    principal: [
      { id: "react" },
      { id: "next", contarProyectos: true, nota: "v16" },
      { id: "tailwind" },
      { id: "wordpress", nota: "TVV multisite" },
    ],
    secundario: [{ id: "mui" }, { id: "bootstrap" }],
  },
  {
    category: "Backend y APIs",
    principal: [
      { id: "nodejs", nota: "HazloÁgil" },
      { id: "graphql", nota: "HazloÁgil" },
      { id: "apollo" },
    ],
    secundario: [
      { id: "express" },
      { id: "laravel", etiqueta: "Laravel 12" },
      { id: "strapi" },
      { id: "django" },
      { id: "restapis" },
      { id: "authjs" },
    ],
  },
  {
    category: "Bases de datos",
    principal: [
      { id: "postgresql", contarProyectos: true, nota: "HazloÁgil" },
      { id: "prisma", contarProyectos: true },
      { id: "sequelize", nota: "HazloÁgil" },
    ],
    secundario: [{ id: "mysql" }, { id: "oracle" }, { id: "neon" }, { id: "drizzle" }],
  },
  {
    category: "Cloud y DevOps",
    principal: [
      { id: "aws", nota: "Lambda · EC2" },
      { id: "serverless", nota: "HazloÁgil" },
    ],
    secundario: [
      { id: "docker" },
      { id: "githubactions" },
      { id: "vercel" },
      { id: "railway" },
      { id: "cloudinary" },
      { id: "googlecloud" },
    ],
  },
  {
    category: "Automatización e IA",
    principal: [{ id: "n8n", nota: "IAsocial · SalónApp" }],
    secundario: [{ id: "gemini" }, { id: "mcp" }],
  },
  {
    category: "Herramientas",
    principal: [{ id: "git" }, { id: "claude", nota: "Claude Code" }],
    secundario: [{ id: "jira" }],
  },
];

export function contarProyectos(id: TechId): number {
  return PROJECTS.filter((p) => p.tags.some((tag) => techDeEtiqueta(tag) === id)).length;
}

export function contextoDe(item: SkillItem): string {
  const partes: string[] = [];
  if (item.contarProyectos) {
    const n = contarProyectos(item.id);
    if (n > 0) partes.push(`${n} ${n === 1 ? "proyecto" : "proyectos"}`);
  }
  if (item.nota) partes.push(item.nota);
  return partes.join(" · ");
}

export function nombreDe(item: SkillItem): string {
  return item.etiqueta ?? TECH[item.id].label;
}
