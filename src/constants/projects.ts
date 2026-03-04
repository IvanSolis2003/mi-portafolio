export interface Project {
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  image?: string;
  tags: string[];
  repo?: string;
  demo?: string;
}

export const PROJECTS: Project[] = [
  {
    title: "E-Shop Multivendedor",
    description: "Plataforma de e-commerce de alto rendimiento con arquitectura moderna. Permite la gestión de múltiples tiendas, productos destacados y carrito de compras.",
    problem: "Las microempresas necesitaban una forma sencilla de vender online sin asumir altos costos de infraestructura individual.",
    solution: "Se desarrolló una plataforma centralizada (Next.js + Strapi) multi-inquilino que permite a múltiples vendedores administrar su catálogo concurrentemente bajo un mismo portal.",
    image: "/eshop.png",
    tags: ["Next.js", "Strapi", "Tailwind CSS", "PostgreSQL", "Vercel"],
    demo: "https://e-commerce-multivendor-bcrk.vercel.app/", // Tu link real
  },
  {
    title: "Plataforma de Gestión Financiera y Préstamos",
    description: "Aplicación Full-Stack construida con el ecosistema Laravel, orientada a la administración segura de carteras de préstamos, garantizando la integridad de transacciones mediante POO y bases de datos relacionales.",
    problem: "El seguimiento manual del proceso de prestamos de activos tecnologicos generaba falta de trazabilidad y perdida de estos activos.",
    solution: "Implementación de una arquitectura automatizada que centraliza los flujos de prestamos. Integra un motor de cálculo preciso para cuotas y un cron de notificaciones por correo electrónico que alerta proactivamente sobre vencimientos.",
    image: "/sispre.png",
    tags: ["PHP", "Laravel", "MySQL", "Ingeniería de Software"],
    repo: "https://github.com/IvanSolis2003",
  }
];