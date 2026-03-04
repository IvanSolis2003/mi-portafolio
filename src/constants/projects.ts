export interface Project {
  title: string;
  description: string;
  problem?: string;
  solution?: string;
  image?: string;
  tags: string[];
  repo?: string;
  demo?: string;
  testCredentials?: {
    user: string;
    password: string;
    role: string;
  };
}

export const PROJECTS: Project[] = [
  {
    title: "E-Shop Multivendedor",
    description: "Plataforma de e-commerce de alto rendimiento con arquitectura moderna. Permite la gestión de múltiples tiendas, productos destacados y carrito de compras.",
    problem: "Los pequeños y medianos emprendedores enfrentan altas barreras de entrada para vender en línea: crear una tienda propia requiere inversión en desarrollo, hosting, pasarelas de pago y marketing. Al mismo tiempo, los consumidores deben navegar múltiples sitios para comparar productos y precios, sin garantías de confianza ni un proceso de compra unificado.",
    solution: "Se desarrolló un marketplace multivendor que conecta múltiples vendedores con compradores en una sola plataforma. Permite a los emprendedores publicar y gestionar sus productos sin necesidad de infraestructura propia, mientras los clientes disfrutan de una experiencia de compra centralizada, segura y con variedad de tiendas.",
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
    demo: "https://sistema-de-prestamos-w51n.onrender.com/",
    testCredentials: {
      user: "tester@correo.com",
      password: "123456",
      role: "Operador",
    },
  }
];