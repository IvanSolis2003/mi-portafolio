export interface SkillItem {
  name: string;
  level: 1 | 2 | 3; // 1=Básico, 2=Intermedio, 3=Avanzado
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export const SKILLS: SkillGroup[] = [
  {
    category: "Lenguajes",
    items: [
      { name: "JavaScript", level: 3 },
      { name: "TypeScript", level: 3 },
      { name: "PHP", level: 3 },
      { name: "Python", level: 2 },
      { name: "Java (POO)", level: 2 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 3 },
      { name: "Laravel 10", level: 3 },
      { name: "Express", level: 2 },
      { name: "REST APIs", level: 3 },
      { name: "GraphQL", level: 2 },
      { name: "Auth.js / NextAuth", level: 3 },
      { name: "Strapi", level: 2 },
      { name: "Django", level: 1 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "Next.js 14", level: 3 },
      { name: "React", level: 3 },
      { name: "Tailwind CSS", level: 3 },
      { name: "Material UI", level: 2 },
      { name: "Bootstrap", level: 2 },
      { name: "WordPress", level: 2 },
    ],
  },
  {
    category: "Bases de Datos",
    items: [
      { name: "PostgreSQL", level: 3 },
      { name: "MySQL", level: 3 },
      { name: "Neon", level: 3 },
      { name: "Prisma ORM", level: 2 },
      { name: "Sequelize", level: 2 },
      { name: "Oracle SQL", level: 2 },
    ],
  },
  {
    category: "Herramientas & DevOps",
    items: [
      { name: "Git & GitHub", level: 3 },
      { name: "Vercel", level: 3 },
      { name: "n8n (Automatización)", level: 2 },
      { name: "AWS", level: 1 },
      { name: "MCP", level: 2 },
      { name: "Docker", level: 1 },
    ],
  },
  {
    category: "Metodologías",
    items: [
      { name: "Scrum", level: 2 },
      { name: "Ingeniería de Software", level: 3 },
      { name: "Testing Automatizado", level: 2 },
      { name: "MVC", level: 3 },
    ],
  },
];
