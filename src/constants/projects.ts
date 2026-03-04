export interface Project {
  title: string;
  description: string;
  tags: string[];
  repo?: string;
  demo?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "Sistema de Préstamos (Laravel)",
    description: "Desarrollo enfocado en la Gestión de Requerimientos y Modelamiento de Procesos de Negocios. Incluye lógica compleja de POO y administración de bases de datos relacionales.",
    tags: ["PHP", "Laravel", "MySQL", "Ingeniería de Software"],
    repo: "https://github.com/tu-usuario/sistema-prestamos",
  },
  {
    title: "E-commerce (Next.js & Strapi)",
    description: "Aplicación Full-Stack con arquitectura de Componentes Web. Implementa seguridad de software y consumo de servicios TI mediante una API Headless.",
    tags: ["Next.js", "Strapi", "PostgreSQL", "Seguridad"],
    repo: "https://github.com/tu-usuario/ecommerce-strapi",
  }
];