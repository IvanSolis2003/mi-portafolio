import type { IconType } from "react-icons";
import {
  SiJavascript,
  SiTypescript,
  SiPhp,
  SiPython,
  SiNodedotjs,
  SiLaravel,
  SiDjango,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiPostgresql,
  SiMysql,
  SiPrisma,
  SiGit,
  SiVercel,
  SiN8N,
  SiDocker,
  SiStrapi,
  SiRailway,
  SiCloudinary,
  SiGithubactions,
  SiServerless,
  SiGraphql,
  SiExpress,
  SiSequelize,
  SiWordpress,
  SiAnthropic,
  SiGooglegemini,
  SiPwa,
  SiResend,
  SiApollographql,
  SiJira,
  SiClaude,
  SiDrizzle,
  SiGooglecloud,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { TbApi, TbShieldLock, TbDatabase } from "react-icons/tb";

export interface Tecnologia {
  label: string;
  Icon: IconType;
  color?: string;
}

const CATALOGO = {
  javascript: { label: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  php: { label: "PHP", Icon: SiPhp, color: "#777BB4" },
  python: { label: "Python", Icon: SiPython, color: "#3776AB" },
  java: { label: "Java", Icon: FaJava, color: "#E76F00" },
  nodejs: { label: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  laravel: { label: "Laravel", Icon: SiLaravel, color: "#FF2D20" },
  express: { label: "Express", Icon: SiExpress },
  graphql: { label: "GraphQL", Icon: SiGraphql, color: "#E10098" },
  apollo: { label: "Apollo Federation", Icon: SiApollographql },
  strapi: { label: "Strapi", Icon: SiStrapi, color: "#4945FF" },
  django: { label: "Django", Icon: SiDjango, color: "#44B78B" },
  restapis: { label: "REST APIs", Icon: TbApi },
  authjs: { label: "Auth.js / NextAuth", Icon: TbShieldLock },
  next: { label: "Next.js", Icon: SiNextdotjs },
  react: { label: "React", Icon: SiReact, color: "#61DAFB" },
  tailwind: { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  mui: { label: "Material UI", Icon: SiMui, color: "#007FFF" },
  bootstrap: { label: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
  wordpress: { label: "WordPress", Icon: SiWordpress, color: "#21759B" },
  pwa: { label: "PWA", Icon: SiPwa, color: "#5A0FC8" },
  postgresql: { label: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  mysql: { label: "MySQL", Icon: SiMysql, color: "#4479A1" },
  prisma: { label: "Prisma", Icon: SiPrisma },
  sequelize: { label: "Sequelize", Icon: SiSequelize, color: "#52B0E7" },
  drizzle: { label: "Drizzle ORM", Icon: SiDrizzle, color: "#C5F74F" },
  oracle: { label: "Oracle SQL", Icon: TbDatabase, color: "#F80000" },
  neon: { label: "Neon", Icon: TbDatabase, color: "#00E599" },
  aws: { label: "AWS", Icon: FaAws, color: "#FF9900" },
  serverless: { label: "Serverless Framework", Icon: SiServerless, color: "#FD5750" },
  googlecloud: { label: "Google Cloud", Icon: SiGooglecloud, color: "#4285F4" },
  docker: { label: "Docker", Icon: SiDocker, color: "#2496ED" },
  githubactions: { label: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
  vercel: { label: "Vercel", Icon: SiVercel },
  railway: { label: "Railway", Icon: SiRailway },
  cloudinary: { label: "Cloudinary", Icon: SiCloudinary, color: "#3448C5" },
  resend: { label: "Resend", Icon: SiResend },
  n8n: { label: "n8n", Icon: SiN8N, color: "#EA4B71" },
  gemini: { label: "Gemini API", Icon: SiGooglegemini, color: "#8E75FF" },
  mcp: { label: "MCP", Icon: SiAnthropic, color: "#D97757" },
  claude: { label: "Claude", Icon: SiClaude, color: "#D97757" },
  git: { label: "Git", Icon: SiGit, color: "#F05032" },
  jira: { label: "Jira", Icon: SiJira, color: "#0052CC" },
} satisfies Record<string, Tecnologia>;

export type TechId = keyof typeof CATALOGO;

export const TECH: Record<TechId, Tecnologia> = CATALOGO;

const ETIQUETA_A_TECH: Record<string, TechId> = {
  "JavaScript": "javascript",
  "TypeScript": "typescript",
  "PHP": "php",
  "Laravel 12": "laravel",
  "Next.js 14": "next",
  "Next.js 15": "next",
  "Next.js 16": "next",
  "Tailwind CSS": "tailwind",
  "Material UI": "mui",
  "PWA": "pwa",
  "PostgreSQL": "postgresql",
  "Prisma": "prisma",
  "Drizzle ORM": "drizzle",
  "Neon": "neon",
  "Cloud Run": "googlecloud",
  "Strapi 5": "strapi",
  "Auth.js": "authjs",
  "NextAuth.js": "authjs",
  "AWS EC2": "aws",
  "AWS Lambda": "aws",
  "Serverless Framework": "serverless",
  "Docker": "docker",
  "GitHub Actions": "githubactions",
  "Vercel": "vercel",
  "Railway": "railway",
  "Cloudinary": "cloudinary",
  "Resend": "resend",
  "n8n": "n8n",
  "Gemini API": "gemini",
  "MCP": "mcp",
};

export function techDeEtiqueta(etiqueta: string): TechId | undefined {
  return ETIQUETA_A_TECH[etiqueta];
}

export const TOTAL_TECNOLOGIAS = Object.keys(TECH).length;
