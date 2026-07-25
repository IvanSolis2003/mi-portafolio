import { IconType } from "react-icons";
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
  SiGraphql,
  SiExpress,
  SiSequelize,
  SiWordpress,
  SiAnthropic,
} from "react-icons/si";
import { FaJava, FaAws } from "react-icons/fa";
import { TbApi, TbTestPipe, TbShieldLock, TbDatabase } from "react-icons/tb";
import { VscServerProcess } from "react-icons/vsc";
import { GoIterations } from "react-icons/go";
import { MdOutlineMailOutline, MdArchitecture } from "react-icons/md";

export const TECH_ICONS: Record<string, IconType> = {
  // Lenguajes
  "JavaScript": SiJavascript,
  "TypeScript": SiTypescript,
  "PHP": SiPhp,
  "Python": SiPython,
  "Java (POO)": FaJava,

  // Backend
  "Node.js": SiNodedotjs,
  "Laravel 10": SiLaravel,
  "Django": SiDjango,
  "REST APIs": TbApi,
  "Express": SiExpress,
  "GraphQL": SiGraphql,
  "Auth.js / NextAuth": TbShieldLock,

  // Frontend
  "Next.js 14": SiNextdotjs,
  "Next.js 15": SiNextdotjs,
  "Next.js 16": SiNextdotjs,
  "Next.js": SiNextdotjs,
  "React": SiReact,
  "Tailwind CSS": SiTailwindcss,
  "Bootstrap": SiBootstrap,
  "Material UI": SiMui,
  "WordPress": SiWordpress,

  // Bases de Datos
  "PostgreSQL": SiPostgresql,
  "MySQL": SiMysql,
  "Prisma ORM": SiPrisma,
  "Prisma": SiPrisma,
  "Oracle SQL": TbDatabase,
  "Neon": TbDatabase,
  "Sequelize": SiSequelize,

  // Herramientas & DevOps
  "Git & GitHub": SiGit,
  "Vercel": SiVercel,
  "n8n (Automatización)": SiN8N,
  "n8n": SiN8N,
  "Docker": SiDocker,
  "AWS": FaAws,
  "MCP": SiAnthropic,

  // Metodologías
  "Scrum": GoIterations,
  "Ingeniería de Software": MdArchitecture,
  "Testing Automatizado": TbTestPipe,
  "MVC": VscServerProcess,

  // Project-specific tags
  "Strapi": SiStrapi,
  "Blade": SiLaravel,
  "SMTP": MdOutlineMailOutline,
  "Railway": SiRailway,
};

// Colores oficiales de marca de cada logo.
// Las tecnologías sin entrada usan un color adaptable al tema (logos monocromáticos
// o íconos genéricos como Next.js, Vercel, Express, Prisma, REST APIs, metodologías).
export const BRAND_COLORS: Record<string, string> = {
  "JavaScript": "#F7DF1E",
  "TypeScript": "#3178C6",
  "PHP": "#777BB4",
  "Python": "#3776AB",
  "Java (POO)": "#E76F00",
  "Node.js": "#339933",
  "Laravel 10": "#FF2D20",
  "GraphQL": "#E10098",
  "Strapi": "#4945FF",
  "Django": "#44B78B",
  "React": "#61DAFB",
  "Tailwind CSS": "#06B6D4",
  "Material UI": "#007FFF",
  "Bootstrap": "#7952B3",
  "WordPress": "#21759B",
  "PostgreSQL": "#4169E1",
  "MySQL": "#4479A1",
  "Neon": "#00E599",
  "Sequelize": "#52B0E7",
  "Oracle SQL": "#F80000",
  "Git & GitHub": "#F05032",
  "n8n (Automatización)": "#EA4B71",
  "AWS": "#FF9900",
  "MCP": "#D97757",
  "Docker": "#2496ED",
};
