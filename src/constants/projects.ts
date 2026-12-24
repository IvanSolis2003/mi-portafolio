export type ProjectCategory = "E-commerce" | "Sistemas" | "Web" | "Automatización";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  problem?: string;
  solution?: string;
  image?: string;
  altImagen?: string;
  pieImagen?: string;
  capturaExtra?: { src: string; alt: string; pie: string; ancho: number; alto: number };
  tags: string[];
  destacado?: {
    orden: number;
    titulo: string;
    descripcion: string;
    tecnologias: string[];
    imagen?: string;
  };
  casoEstudio?: {
    resumen?: string;
    rol: string;
    arquitectura: [string, string][];
    decisiones: string[];
    resultado: string;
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
    casoEstudio: {
      resumen: "Marketplace con múltiples tiendas, catálogo y carrito de compras.",
      rol: "Desarrollo full stack e infraestructura de despliegue.",
      arquitectura: [
        ["Interfaz", "Next.js en Vercel"],
        ["API y despliegue", "Strapi en Docker sobre AWS EC2"],
        ["Datos e imágenes", "PostgreSQL serverless y Cloudinary"],
      ],
      decisiones: [
        "Separar la interfaz del backend y utilizar almacenamiento externo para que la instancia pueda recrearse.",
        "Construir las imágenes Docker en GitHub Actions y distribuirlas mediante GHCR.",
      ],
      resultado: "Plataforma que reúne varias tiendas con un catálogo centralizado. El backend puede actualizarse descargando una imagen construida en CI.",
    },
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
    casoEstudio: {
      rol: "Desarrollo full stack, modelado del inventario y despliegue serverless.",
      arquitectura: [
        ["Interfaz", "Blade y Tailwind CSS"],
        ["Lógica de negocio", "PHP y Laravel, arquitectura MVC"],
        ["Datos y ejecución", "PostgreSQL serverless y AWS Lambda"],
      ],
      decisiones: [
        "Representar el estado de los activos y sus movimientos con reglas de transición y auditoría por rol.",
        "Usar códigos QR para identificar equipos y migrar la ejecución a AWS Lambda mediante Bref.",
      ],
      resultado: "Inventario centralizado con registro de préstamos, trazabilidad por equipo y notificaciones de vencimiento.",
    },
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
    casoEstudio: {
      rol: "Desarrollo full stack, integración de IA y diseño mobile-first.",
      arquitectura: [
        ["Aplicación", "Next.js y PWA"],
        ["IA y postura", "Gemini API y MediaPipe Pose en el cliente"],
        ["Datos y fotos", "PostgreSQL, Prisma y Cloudinary"],
      ],
      decisiones: [
        "Personalizar las rutinas con un motor de sobrecarga progresiva según equipamiento y objetivo.",
        "Realizar la comparación de postura en el dispositivo y utilizar subidas de fotos firmadas.",
      ],
      resultado: "Aplicación instalable con generación de rutinas, asistente conversacional y registro visual del progreso. Desplegada con cuentas de demostración.",
    },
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
    casoEstudio: {
      resumen: "Reservas en línea, agenda administrativa y recordatorios para centros de estética.",
      rol: "Desarrollo full stack y automatización de la agenda.",
      arquitectura: [
        ["Interfaz", "Next.js y Material UI"],
        ["Datos y acceso", "PostgreSQL, Prisma y NextAuth.js"],
        ["Automatización", "Flujos de n8n para recordatorios"],
      ],
      decisiones: [
        "Separar la reserva pública de la agenda del administrador.",
        "Programar confirmaciones y recordatorios antes de la cita para que el salón gestione las reservas desde un panel.",
      ],
      resultado: "Flujo de reserva en línea con catálogo de servicios, confirmación, recordatorios y seguimiento del estado de las citas.",
    },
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
    casoEstudio: {
      rol: "Desarrollo full stack, integración de IA y orquestación de automatizaciones.",
      arquitectura: [
        ["Aplicación", "Next.js, Drizzle ORM y PostgreSQL"],
        ["Generación", "n8n, Gemini API y Gotenberg"],
        ["Publicación y despliegue", "Flujos por red social y Cloud Run"],
      ],
      decisiones: [
        "Centralizar los estados y cuotas en la aplicación y orquestar la generación y publicación mediante n8n.",
        "Incluir la revisión del cliente y diferenciar la publicación automática, el borrador y las tareas manuales según la red.",
      ],
      resultado: "Cinco flujos de automatización validados en n8n real. La versión 2 superó 36 de 36 casos de prueba en noviembre de 2026.",
    },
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
    casoEstudio: {
      resumen: "Catálogo, cotizador con fotografías y panel de administración autogestionable.",
      rol: "Desarrollo full stack y diseño del flujo de cotización.",
      arquitectura: [
        ["Interfaz", "Next.js y Material UI"],
        ["Datos y acceso", "PostgreSQL, Prisma y Auth.js"],
        ["Archivos y despliegue", "Vercel Blob y Vercel"],
      ],
      decisiones: [
        "Dividir la cotización en cinco pasos e incorporar una carga de fotografías.",
        "Permitir editar productos, proyectos y contenido desde un panel de administración.",
      ],
      resultado: "Demo funcional con registro de cotizaciones, seguimiento por estados y administración del catálogo sin editar código.",
    },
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
    casoEstudio: {
      resumen: "Catálogo de joyería artesanal, blog y gestión de productos desde un panel.",
      rol: "Desarrollo integral del sitio, catálogo y administración de contenido.",
      arquitectura: [
        ["Interfaz", "Next.js y Material UI"],
        ["Datos y acceso", "PostgreSQL, Prisma y NextAuth.js"],
        ["Imágenes y despliegue", "Cloudinary y Vercel"],
      ],
      decisiones: [
        "Separar las páginas públicas del panel protegido para administrar el catálogo y el blog.",
        "Integrar WhatsApp como canal de venta mediante mensajes por producto.",
      ],
      resultado: "Sitio desplegado con catálogo filtrable, blog y administración de productos, categorías y artículos.",
    },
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
    casoEstudio: {
      resumen: "Gestor personal de credenciales y documentos con cifrado, 2FA e integración MCP.",
      rol: "Desarrollo full stack y diseño de los controles de acceso.",
      arquitectura: [
        ["Aplicación", "Next.js y Material UI"],
        ["Datos y acceso", "PostgreSQL, Prisma y Auth.js con TOTP"],
        ["Documentos e integración", "Vercel Blob privado y MCP por usuario"],
      ],
      decisiones: [
        "Aplicar cifrado a nivel de campo y exigir autenticación de segundo factor.",
        "Mantener los documentos privados y aislar el acceso MCP por usuario.",
      ],
      resultado: "Aplicación desplegada con categorías, gestión de datos y documentos, recordatorios e integración con asistentes mediante MCP.",
    },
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
    casoEstudio: {
      rol: "Desarrollo full stack, integración de identificación de especies y PWA.",
      arquitectura: [
        ["Aplicación", "Next.js y PWA"],
        ["Identificación", "API de PlantNet y catálogo curado"],
        ["Datos e imágenes", "PostgreSQL, Prisma y Cloudinary"],
      ],
      decisiones: [
        "Unificar el frontend y la API en Next.js para mantener una aplicación instalable.",
        "Controlar la privacidad de los hallazgos y permitir la exportación del álbum en formato Darwin Core.",
      ],
      resultado: "Aplicación con álbum, identificación de especies y catálogo de flora chilena. En octubre de 2026 se incorporaron 29 pruebas automatizadas y CI para lint, tests y build.",
    },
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
  },
  {
    slug: "chile-mcp",
    title: "chile-mcp — Datos de Chile para agentes de IA",
    casoEstudio: {
      resumen: "Servidor MCP y API REST en Rust con datos y cálculos de Chile.",
      rol: "Definición del producto, elección de fuentes, decisiones de arquitectura, revisión, despliegue e integración con n8n. Desarrollo asistido con Claude Code, como proyecto para aprender Rust.",
      arquitectura: [
        ["Núcleo", "Los cálculos y una capa común de consultas que usan tanto MCP como REST."],
        ["Datos", "API del Banco Central, caché en memoria y respaldo en SQLite. Los feriados y las comunas son datos propios del repositorio."],
        ["Acceso", "MCP por HTTP o stdio y REST con OpenAPI. El acceso por HTTP exige token."],
        ["Integración con este portafolio", "La web consulta un webhook de n8n, n8n consulta chile-mcp y la respuesta se guarda una hora en Vercel."],
      ],
      decisiones: [
        "MCP y REST comparten la misma capa de consultas, de modo que un agente y un flujo reciben el mismo resultado.",
        "El servicio no tiene puertos públicos y su token no sale del servidor: la web solo conoce el webhook.",
        "Los registros enmascaran el RUT.",
        "No incluye búsqueda de personas por RUT ni de dueños por patente, por privacidad.",
      ],
      resultado: "Versión 0.2.0 publicada con binarios para x86_64 y ARM64, 97 pruebas automatizadas y uso real en este portafolio. En la medición de la versión 0.1.0, sobre un servidor gratuito de 1 GB, la mediana desde la caché fue de 0,6 ms como mínimo y el percentil 95 de 2,8 ms como máximo, con 5,6 MB de memoria en reposo.",
    },
    category: "Automatización",
    description: "Servicio en Rust que entrega a agentes de IA y flujos de n8n datos y cálculos chilenos: validación de RUT, indicadores económicos, conversión de montos, feriados, días hábiles y comunas. Los indicadores que ves en este portafolio se obtienen con él.",
    problem: "Un agente de IA puede equivocarse al calcular un dígito verificador, convertir UF a pesos o contar días hábiles con feriados chilenos. Además, las fuentes públicas no siempre responden: al comenzar el proyecto, las tres fuentes previstas fallaron.",
    solution: "Un solo binario en Rust con nueve herramientas, disponibles por MCP para agentes y por REST para flujos. Los indicadores vienen de la API del Banco Central. Los feriados y comunas van incluidos en el repositorio. Si la fuente de indicadores cae, el servicio entrega el último valor guardado, con aviso y fecha. Cada respuesta correcta incluye un identificador de consulta y sus limitaciones.",
    image: "/chile-mcp-arquitectura.webp",
    altImagen: "Diagrama de arquitectura: el portafolio en Vercel consulta un webhook de n8n, n8n consulta chile-mcp, un servicio en Rust con caché en memoria y respaldo en SQLite, y chile-mcp obtiene los indicadores de la API del Banco Central.",
    pieImagen: "Diagrama de arquitectura de la integración con este portafolio",
    capturaExtra: {
      src: "/chile-mcp-franja.webp",
      alt: "Franja de indicadores de este portafolio con el clima de Talca y los valores de UF, dólar, euro, UTM e IPC al 24 de diciembre.",
      pie: "Franja de indicadores de este portafolio, alimentada por chile-mcp",
      ancho: 1700,
      alto: 146,
    },
    tags: ["Rust", "MCP", "Docker", "n8n", "Axum", "SQLite", "OpenAPI", "GitHub Actions", "Oracle Cloud"],
    repo: "https://github.com/IvanSolis2003/chile-mcp",
  }
];