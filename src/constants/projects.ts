export type ProjectCategory = "E-commerce" | "Sistemas" | "Web" | "Automatización";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  problem?: string;
  solution?: string;
  image?: string;
  tags: string[];
  destacado?: {
    orden: number;
    titulo: string;
    descripcion: string;
    tecnologias: string[];
    imagen?: string;
  };
  repo?: string;
  demo?: string;
  testCredentials?: {
    user: string;
    password: string;
    role: string;
  };
}

export const PROYECTOS_DESPLEGADOS = 14;

export const PROJECTS: Project[] = [
  {
    slug: "e-shop-multivendedor",
    title: "E-Shop Multivendedor",
    category: "E-commerce",
    description: "Plataforma de e-commerce de alto rendimiento con arquitectura moderna. Permite la gestión de múltiples tiendas, productos destacados y carrito de compras.",
    problem: "Los pequeños y medianos emprendedores enfrentan altas barreras de entrada para vender en línea: crear una tienda propia requiere inversión en desarrollo, hosting, pasarelas de pago y marketing. Al mismo tiempo, los consumidores deben navegar múltiples sitios para comparar productos y precios, sin garantías de confianza ni un proceso de compra unificado.",
    solution: "Se desarrolló un marketplace multivendor que conecta múltiples vendedores con compradores en una sola plataforma. Permite a los emprendedores publicar y gestionar sus productos sin necesidad de infraestructura propia, mientras los clientes disfrutan de una experiencia de compra centralizada, segura y con variedad de tiendas. La infraestructura es desacoplada: el frontend se despliega en Vercel y el backend Strapi corre en Docker sobre una instancia EC2 de AWS detrás de un proxy inverso con TLS automático, con la base de datos en PostgreSQL serverless y las imágenes en Cloudinary. La instancia no guarda estado y las imágenes de Docker se construyen en GitHub Actions, así que el servidor puede recrearse por completo sin pérdida de datos.",
    image: "/eshop.png",
    tags: ["Next.js 16", "TypeScript", "Strapi 5", "Tailwind CSS", "PostgreSQL", "AWS EC2", "Docker", "GitHub Actions", "Cloudinary", "Vercel"],
    demo: "https://ecommerce.iasmtech.com",
  },
  {
    slug: "gestion-activos-prestamos",
    title: "Gestión de Activos y Préstamos Tecnológicos",
    destacado: {
      orden: 2,
      titulo: "Gestión de Activos",
      descripcion: "Inventario tecnológico con trazabilidad, préstamos y códigos QR.",
      tecnologias: ["PHP", "Laravel 12", "PostgreSQL", "AWS Lambda"],
    },
    category: "Sistemas",
    description: "Aplicación Full-Stack empresarial que automatiza el control de inventario y la trazabilidad de activos tecnológicos, reemplazando procesos manuales basados en papel y Excel por una plataforma centralizada bajo arquitectura MVC.",
    problem: "La gestión manual del inventario en la Fundación Educacional José Torres generaba pérdida de trazabilidad, inconsistencias en el estado de los equipos y riesgo de pérdida de activos debido a la dependencia de hojas de cálculo.",
    solution: "Plataforma con máquina de estados para activos (Disponible, Prestado, En revisión, Dañado), validación automática por RUT, notificaciones SMTP para confirmaciones y alertas de vencimiento, y registro de auditoría por rol (Administrador/Operador). Cada equipo lleva un código QR que se escanea desde el navegador para consultar su ficha y registrar movimientos sin digitar códigos. El sistema se desplegó sobre arquitectura serverless en AWS Lambda con API Gateway mediante Bref, y la base de datos migró a PostgreSQL serverless, eliminando el costo de mantener un servidor encendido las 24 horas.",
    image: "/sispre.png",
    tags: ["PHP", "Laravel 12", "PostgreSQL", "Blade", "Tailwind CSS", "AWS Lambda", "Serverless Framework", "MVC", "SMTP"],
    demo: "https://sistemaprestamos.iasmtech.com",
    testCredentials: {
      user: "admin@sistemaprestamos.cl",
      password: "Admin123*",
      role: "Administrador",
    },
  },
  {
    slug: "rutinia",
    title: "RutinIA — App de Entrenamiento Inteligente",
    destacado: {
      orden: 3,
      titulo: "RutinIA",
      descripcion: "Rutinas personalizadas, asistente de IA y seguimiento del progreso.",
      tecnologias: ["Next.js 16", "Gemini API", "PWA", "PostgreSQL"],
    },
    category: "Sistemas",
    description: "App mobile-first de entrenamiento que genera rutinas personalizadas según objetivo y equipamiento, con asistente conversacional IA y registro fotográfico de postura y progreso.",
    problem: "Las personas que entrenan en casa o con equipamiento limitado suelen abandonar por falta de orientación o por el alto costo de un entrenador personalizado. Las apps comerciales imponen suscripciones costosas, no se adaptan al contexto real del usuario y no ofrecen herramientas visuales para contrastar la postura o la evolución física.",
    solution: "PWA mobile-first que calcula rutinas semanales adaptadas al equipamiento exacto del usuario mediante un motor propio de sobrecarga progresiva. Integra un asistente conversacional potenciado por Gemini API con respuestas estructuradas y fallback inteligente ante límites de cuota, análisis y comparación de posturas con MediaPipe Pose en cliente sin costo de servidor, subida de fotos firmada a Cloudinary, recordatorios con Resend y soporte PWA para instalación móvil y uso offline.",
    image: "/rutinia.png",
    tags: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Gemini API", "MediaPipe Pose", "PWA", "Material UI", "Cloudinary", "Resend", "Vercel"],
    demo: "https://rutinia-ten.vercel.app",
    repo: "https://github.com/IvanSolis2003/RutinIA",
    testCredentials: {
      user: "demo@iasmtech.com",
      password: "RutinIA-Demo-2026",
      role: "Usuario Demo",
    },
  },
  {
    slug: "salonapp",
    title: "SalónApp — Gestión de Citas para Peluquerías",
    category: "Automatización",
    description: "Sistema de gestión de citas para peluquerías y centros de estética chilenos. Incluye landing page pública con catálogo de servicios, reserva online 24/7, confirmación automática por correo y recordatorios automáticos por WhatsApp antes de cada cita.",
    problem: "Las peluquerías y centros de estética pequeños de la Región del Maule gestionan sus citas a través de WhatsApp y llamadas telefónicas, lo que genera pérdida de tiempo para la dueña, clientes que olvidan sus citas sin previo aviso, y cero registro del historial de cada clienta. No existe una solución tecnológica accesible, en español y con soporte local para este segmento.",
    solution: "Cada salón obtiene una landing page pública con su catálogo de servicios y precios, un formulario de reserva online disponible 24/7, confirmación automática por correo electrónico al momento de agendar, y recordatorios automáticos por WhatsApp 24 horas y 2 horas antes de cada cita. El dueño accede a un panel administrativo para visualizar su agenda del día, gestionar el estado de cada cita y revisar estadísticas básicas del negocio.",
    image: "/salonapp.png",
    tags: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Material UI", "NextAuth.js", "Vercel Blob", "n8n", "Vercel", "Railway"],
    demo: "https://salonapp-phi.vercel.app/",
  },
  {
    slug: "iasocial",
    title: "IAsocial — Contenido para Redes Sociales con IA y n8n",
    destacado: {
      orden: 1,
      titulo: "IAsocial",
      descripcion: "Generación, aprobación y publicación de carruseles con IA y n8n.",
      tecnologias: ["n8n", "Gemini API", "Next.js 15", "PostgreSQL"],
      imagen: "/iasocial-portada.webp",
    },
    category: "Automatización",
    description: "Plataforma que genera y publica carruseles para redes sociales de forma automática, con n8n como motor de generación y publicación. Incluye una demo pública para prospectos, un portal donde el cliente revisa y aprueba cada publicación y un panel de administración.",
    problem: "Las PYMEs necesitan publicar contenido de forma constante en redes sociales, pero no tienen tiempo ni un diseñador, y una agencia les resulta costosa. Terminan publicando de forma irregular y gestionan ideas, aprobaciones y fechas por WhatsApp o planillas, sin trazabilidad ni control de lo que se publica.",
    solution: "La app concentra clientes, estados, versiones y cuotas por plan, y n8n hace el trabajo pesado: un webhook avisa a n8n cuando hay trabajo, un flujo genera el carrusel con Gemini y renderiza cada slide como imagen con Gotenberg, y otros flujos lo publican en Instagram y Facebook, lo dejan como borrador en TikTok y marcan LinkedIn como tarea manual. El cliente aprueba o pide cambios desde un enlace, sin contraseñas, y los tokens de redes se guardan cifrados con AES-256-GCM. Los 5 flujos de n8n se probaron en una instancia real con 36 casos borde (36 de 36 en la versión 2), y cada merge a main corre ESLint, tsc y pruebas, aplica migraciones a Neon y despliega en Cloud Run con GitHub Actions.",
    image: "/n8n.png",
    tags: ["Next.js 15", "TypeScript", "n8n", "Gemini API", "Gotenberg", "Tailwind CSS", "PostgreSQL", "Neon", "Drizzle ORM", "Docker", "Cloud Run", "GitHub Actions"],
    demo: "https://iasocial.iasmtech.com",
  },
  {
    slug: "vidrieria-demo",
    title: "Vidriería Demo — Sitio con Cotizador y Panel Autogestionable",
    category: "Web",
    description: "Sitio web funcional para una vidriería (aluminio, PVC y vidrios) con catálogo de productos y proyectos, cotizador multi-paso con carga de fotos y un panel de administración totalmente autogestionable.",
    problem: "Las vidrierías y talleres de aluminio pequeños no tienen presencia digital y gestionan sus cotizaciones por teléfono o WhatsApp, sin registro ni seguimiento de cada solicitud. Además, dependen de un desarrollador cada vez que necesitan cambiar un precio, subir un proyecto o actualizar su información, lo que hace inviable mantener el sitio al día.",
    solution: "Sitio con catálogo de productos y proyectos, sección Nosotros y contacto con mapa, y un cotizador en 5 pasos que sube fotos, guarda la solicitud en base de datos, notifica por correo y genera un enlace directo a WhatsApp. El panel de administración permite gestión completa y sin código: cotizaciones con estados, productos, categorías, proyectos, testimonios y el contenido de la propia web.",
    image: "/vidrieria.png",
    tags: ["Next.js 15", "TypeScript", "Material UI", "Prisma", "PostgreSQL", "Auth.js", "Vercel Blob", "Vercel"],
    demo: "https://vidrieria-demo-xi.vercel.app/",
    testCredentials: {
      user: "admin@vidrieriademo.cl",
      password: "demo1234",
      role: "Administrador",
    },
  },
  {
    slug: "davielle-orfebres",
    title: "Davielle Orfebres — E-commerce de Joyería Artesanal",
    category: "E-commerce",
    description: "Sitio de e-commerce para una marca de joyería artesanal, con catálogo filtrable, blog editorial, formulario de contacto y un panel de administración con CRUD completo de productos, categorías y artículos.",
    problem: "Los emprendimientos de joyería artesanal venden a través de Instagram y WhatsApp de forma manual, sin un catálogo ordenado ni un espacio propio que transmita la identidad de la marca. Esto limita la confianza del cliente, dificulta mostrar el stock actualizado y deja toda la gestión atada a mensajería informal.",
    solution: "Se desarrolló un sitio con catálogo con búsqueda y filtros por categoría, blog con editor de texto enriquecido, y WhatsApp como canal de venta con mensajes precargados por producto. La dueña administra todo desde un panel propio (productos con múltiples imágenes, categorías y artículos), con SEO, tema claro/oscuro y carga de imágenes a Cloudinary.",
    image: "/davielle.png",
    tags: ["Next.js 14", "TypeScript", "Material UI", "Prisma", "PostgreSQL", "NextAuth.js", "Cloudinary", "Vercel"],
    demo: "https://davielle.iasmtech.com",
  },
  {
    slug: "boveda-personal",
    title: "Bóveda Personal — Gestor Seguro de Credenciales",
    category: "Sistemas",
    description: "Aplicación web para guardar de forma segura credenciales, enlaces y documentos, con cifrado en base de datos, segundo factor obligatorio (TOTP) y un servidor MCP por usuario para conectar el propio asistente de IA a sus datos.",
    problem: "La mayoría de las personas reutiliza contraseñas o las guarda en notas y hojas de cálculo sin cifrar, exponiéndose a filtraciones. Las alternativas comerciales son cajas negras: no se sabe cómo se almacena la información ni se puede integrar con las herramientas propias de forma controlada.",
    solution: "Bóveda cifra las contraseñas y los secretos TOTP con AES-256-GCM a nivel de campo, exige login con segundo factor, organiza los ítems en categorías jerárquicas con drag & drop y almacena documentos en un blob privado de lectura autenticada. Incluye generador de contraseñas, autobloqueo, recordatorios por correo y un servidor MCP aislado por usuario para consultar los datos desde un asistente sin exponer las contraseñas.",
    image: "/boveda.png",
    tags: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Auth.js", "Material UI", "Vercel", "MCP"],
    demo: "https://bobeda.vercel.app",
  },
  {
    slug: "plantfolio",
    title: "Plantfolio — Identifica y Colecciona la Flora Chilena",
    destacado: {
      orden: 4,
      titulo: "Plantfolio",
      descripcion: "Identifica plantas con IA y colecciona la flora chilena.",
      tecnologias: ["Next.js 16", "TypeScript", "PostgreSQL", "PWA"],
    },
    category: "Web",
    description: "Plataforma web para identificar plantas con IA a partir de una foto y armar un álbum personal de plantas encontradas, con galería pública de la comunidad y catálogo de flora chilena.",
    problem: "Identificar la flora local exige conocimientos botánicos o guías dispersas, y hay pocos recursos centrados en las especies de Chile.",
    solution: "PWA mobile-first e instalable que identifica la especie a partir de una foto con la API de PlantNet y la contrasta con una lista curada de flora nativa de Chile para indicar si es nativa. Cada hallazgo se guarda en un álbum personal con hasta 3 fotos y una nota, se ubica en un mapa con coordenadas aproximadas y puede compartirse en la galería pública de la comunidad, con control de privacidad. Incluye un catálogo buscable de especies, alertas de riego según el clima, logros y desafíos por temporada, y exportación del álbum a CSV Darwin Core (GBIF e iNaturalist). Las cuentas se verifican por correo y las aprueba un administrador, la sesión viaja en una cookie httpOnly y las fotos se suben a Cloudinary.",
    image: "/plantfolio.png",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Cloudinary", "PWA", "Vercel"],
    demo: "https://plantfolio-web.vercel.app",
  }
];