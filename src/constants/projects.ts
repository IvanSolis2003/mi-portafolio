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
    title: "INMATEDUC — Gestión de Activos y Préstamos Tecnológicos",
    description: "Aplicación Full-Stack empresarial que automatiza el control de inventario y la trazabilidad de activos tecnológicos, reemplazando procesos manuales basados en papel y Excel por una plataforma centralizada bajo arquitectura MVC.",
    problem: "La gestión manual del inventario en la Fundación Educacional José Torres generaba pérdida de trazabilidad, inconsistencias en el estado de los equipos y riesgo de pérdida de activos debido a la dependencia de hojas de cálculo.",
    solution: "Plataforma con máquina de estados para activos (Disponible, Prestado, En revisión, Dañado), validación automática por RUT, notificaciones SMTP para confirmaciones y alertas de vencimiento, y registro de auditoría por rol (Administrador/Operador).",
    image: "/sispre.png",
    tags: ["PHP", "Laravel 10", "MySQL", "Blade", "Tailwind CSS", "MVC", "SMTP"],
    repo: "https://github.com/IvanSolis2003",
    demo: "https://sistema-de-prestamos-w51n.onrender.com/",
    testCredentials: {
      user: "tester@correo.com",
      password: "123456",
      role: "Operador",
    },
  }
];