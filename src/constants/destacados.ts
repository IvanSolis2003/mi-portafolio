export interface Destacado {
  nombre: string;
  descripcion: string;
  meta: string[];
  url: string;
  n8n?: boolean;
}

export const DESTACADOS: Destacado[] = [
  {
    nombre: "E-Shop Multivendedor",
    descripcion: "Marketplace multivendedor con Next.js, Strapi y PostgreSQL, con el backend en Docker sobre AWS EC2.",
    meta: ["TypeScript", "Next.js", "Strapi"],
    url: "https://ecommerce.iasmtech.com",
  },
  {
    nombre: "Plantfolio",
    descripcion: "PWA para identificar plantas con IA a partir de una foto y armar un álbum de flora chilena.",
    meta: ["TypeScript", "Next.js", "PWA"],
    url: "https://plantfolio-web.vercel.app",
  },
  {
    nombre: "IAsocial",
    descripcion: "Genera y publica carruseles en redes sociales con n8n como motor: Gemini crea el contenido y los flujos publican en Instagram, Facebook y TikTok.",
    meta: ["n8n", "Gemini API", "Next.js"],
    url: "https://iasocial.iasmtech.com",
    n8n: true,
  },
];
