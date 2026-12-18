import { TOTAL_TECNOLOGIAS } from "./tech";

export const NOMBRE = "Iván Solís";

export const SITIO = "https://dev.iasmtech.com";

export { CONTACTO } from "./contacto";

export const DISPONIBILIDAD = "Disponible para proyectos";

export const TITULARES = ["Analista Programador", "Full Stack Developer", "Backend Developer"];

export const PRESENTACION =
  "Desarrollo aplicaciones web de punta a punta con **TypeScript, Node.js, GraphQL y Next.js** sobre **AWS serverless**, y automatizo procesos de PYMEs con **n8n**. Vengo de más de una década liderando equipos en retail tecnológico, por eso diseño pensando en el negocio.";

export const TITULO_PORTADA = "Desarrollador Full Stack · Automatización e IA";
export const PRESENTACION_PORTADA =
  "Desarrollo aplicaciones web y automatizo procesos empresariales con **TypeScript, Next.js, AWS y n8n**. Combino experiencia tecnológica con más de una década liderando equipos.";

export const ANIOS_LIDERANDO_EQUIPOS = 12;

export const TECNOLOGIAS_DESTACADAS = Math.floor((TOTAL_TECNOLOGIAS - 1) / 5) * 5;

export const SOBRE_MI = [
  "Mi camino hacia el desarrollo de software no fue el tradicional. Pasé más de una década liderando equipos en una tienda Apple Premium Reseller en Santiago, donde aprendí que la tecnología solo tiene valor cuando resuelve problemas reales para personas reales.",
  "Hoy vivo en **Talca, Región del Maule**, titulado como **Técnico de Nivel Superior en Programación y Análisis de Sistemas** (con distinción máxima) y trabajando como **Desarrollador Full Stack en Hazlo Ágil**. Combino esa experiencia en gestión con el desarrollo de aplicaciones web completas — desde el backend hasta la interfaz — con énfasis en código limpio, escalable y orientado al negocio.",
  "Me apasionan los proyectos con impacto local: automatizaciones para PYMEs, sistemas que reemplazan procesos manuales, y soluciones que funcionan para el Chile real, no solo para Santiago.",
];

export const DATOS_RAPIDOS = {
  ubicacion: "Talca, Región del Maule · remoto",
  hoy: "Desarrollador de Software en HazloÁgil",
  stack: "TypeScript · Node.js · GraphQL · AWS · n8n",
  trayectoria: [
    { periodo: "2009–21", detalle: "Jefe de tienda (Apple Premium Reseller, Santiago)" },
    { periodo: "2024–26", detalle: "Programación y Análisis de Sistemas (CFT San Agustín, distinción máxima)" },
    { periodo: "2026", detalle: "Desarrollador Full Stack (HazloÁgil, remoto)" },
  ],
};

export interface Experiencia {
  cargo: string;
  periodo: string;
  actual?: boolean;
  modalidad?: string;
  logros: string[];
}

export const EXPERIENCIA: Experiencia[] = [
  {
    cargo: "Desarrollador de Software — Hazlo Ágil",
    periodo: "may. 2026 — Actualidad",
    actual: true,
    modalidad: "Jornada completa · Remoto",
    logros: [
      "Desarrollo Full Stack en proyectos de clientes con **TypeScript, Node.js, Apollo Federation (GraphQL)** y **PostgreSQL**.",
      "Infraestructura en **AWS** con **Serverless Framework**.",
      "Sitios **WordPress** en la plataforma SaaS multisite TVV, con metodología **Scrum**.",
    ],
  },
  {
    cargo: "Practicante Analista Programador Full Stack — Hazlo Ágil",
    periodo: "mar. 2026 — may. 2026",
    modalidad: "Contrato de formación · Remoto",
    logros: [
      "Implementación y consumo de APIs **GraphQL** con Apollo Federation.",
      "Integración con servicios **AWS** y desarrollo **serverless**.",
      "**PostgreSQL** con **Sequelize** y trabajo en equipo con **Scrum**.",
    ],
  },
  {
    cargo: "Jefe de Tienda / Subjefe — Reifschneider (Apple Premium Reseller)",
    periodo: "2009 — 2021",
    logros: [
      "Liderazgo de equipos multidisciplinarios en sucursales de alta relevancia tecnológica en Santiago.",
      "Gestión operativa y resolución de problemas críticos, habilidades que hoy aplico en el análisis y desarrollo de software.",
    ],
  },
];

export const EDUCACION = [
  {
    titulo: "Técnico de Nivel Superior en Programación y Análisis de Sistemas",
    periodo: "2024 — 2026",
    detalle: "CFT San Agustín, Talca • **Titulado con distinción máxima (6,2)**",
  },
  {
    titulo: "Ingeniería en Administración Agroindustrial",
    periodo: "2003 — 2006",
    detalle: "UTEM, Santiago • 5 Semestres",
  },
];

export const FORMACION_PROYECTADA = {
  titulo: "Ingeniería de Ejecución en Computación e Informática",
  periodo: "Ingreso proyectado · 2027",
  detalle: "Universidad Católica del Maule, Talca · Admisión especial, prematrícula confirmada.",
};

export const RUTAS_FORMACION = [
  { area: "Cloud e inteligencia artificial", detalle: "AWS Certified AI Practitioner (AIF-C01)." },
  { area: "Desarrollo con IA", detalle: "Anthropic Academy: MCP, agentes, habilidades y Claude API." },
  { area: "Calidad de software", detalle: "Ruta ISTQB CTFL y CT-GenAI." },
];
