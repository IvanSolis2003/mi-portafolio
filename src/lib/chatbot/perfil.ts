import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  ANIOS_LIDERANDO_EQUIPOS,
  CONTACTO,
  DATOS_RAPIDOS,
  DISPONIBILIDAD,
  EDUCACION,
  EXPERIENCIA,
  NOMBRE,
  PRESENTACION,
  SITIO,
  SOBRE_MI,
  TECNOLOGIAS_DESTACADAS,
  TITULARES,
} from "../../constants/portfolio";
import { PROJECTS, PROYECTOS_DESPLEGADOS } from "../../constants/projects";
import { SKILLS, SkillItem, contextoDe, nombreDe } from "../../constants/skills";
import { obtenerTotalContribuciones } from "../githubTotal";

function sinNegritas(texto: string): string {
  return texto.replace(/\*\*/g, "");
}

function habilidad(item: SkillItem): string {
  const contexto = contextoDe(item);
  return contexto ? `${nombreDe(item)} (${contexto})` : nombreDe(item);
}

const CONTENIDOS = ["linkedin.md", "asistente.md", "n8n.md", "chile-mcp.md", "trayectoria.md", "extra.md"] as const;

async function leerContenido(archivo: (typeof CONTENIDOS)[number]): Promise<string> {
  const texto = await readFile(path.join(process.cwd(), "content", "chatbot", archivo), "utf8");
  return texto.replace(/\r\n/g, "\n").trim();
}

async function cifras(): Promise<string[]> {
  const lineas = [
    `- Proyectos desplegados: más de ${PROYECTOS_DESPLEGADOS}`,
    `- Tecnologías: más de ${TECNOLOGIAS_DESTACADAS}`,
    `- Años liderando equipos: ${ANIOS_LIDERANDO_EQUIPOS}`,
  ];
  try {
    const total = await obtenerTotalContribuciones(CONTACTO.usuarioGithub);
    lineas.push(`- Contribuciones en GitHub en el último año: ${total}`);
  } catch (error) {
    console.error("Perfil sin contribuciones de GitHub:", error);
  }
  return lineas;
}

async function seccionPortafolio(): Promise<string> {
  const proyectos = PROJECTS.map((proyecto) =>
    [
      `#### ${proyecto.title}`,
      `slug: ${proyecto.slug}`,
      `Categoría: ${proyecto.category}`,
      proyecto.description,
      `Stack: ${proyecto.tags.join(", ")}`,
      ...(proyecto.demo ? [`Demo: ${proyecto.demo}`] : []),
    ].join("\n")
  );

  const habilidades = SKILLS.map((grupo) =>
    [
      `#### ${grupo.category}`,
      `Stack principal: ${grupo.principal.map(habilidad).join(", ")}`,
      `También ha trabajado con: ${grupo.secundario.map(habilidad).join(", ")}`,
    ].join("\n")
  );

  const experiencia = EXPERIENCIA.map((item) =>
    [
      `#### ${item.cargo}`,
      [item.periodo, item.modalidad].filter(Boolean).join(" · "),
      ...item.logros.map((logro) => `- ${sinNegritas(logro)}`),
    ].join("\n")
  );

  const educacion = EDUCACION.map(
    (estudio) => `- ${estudio.titulo} (${estudio.periodo}): ${sinNegritas(estudio.detalle)}`
  );

  return [
    "## Portafolio (dev.iasmtech.com)",
    "### Presentación",
    `${NOMBRE}. ${TITULARES.join(" / ")}. ${DISPONIBILIDAD}.`,
    sinNegritas(PRESENTACION),
    "### Cifras",
    (await cifras()).join("\n"),
    "### Sobre mí",
    ...SOBRE_MI.map(sinNegritas),
    "### Datos rápidos",
    [
      `- Ubicación: ${DATOS_RAPIDOS.ubicacion}`,
      `- Hoy: ${DATOS_RAPIDOS.hoy}`,
      `- Stack actual: ${DATOS_RAPIDOS.stack}`,
      ...DATOS_RAPIDOS.trayectoria.map((hito) => `- ${hito.periodo}: ${hito.detalle}`),
    ].join("\n"),
    "### Proyectos",
    ...proyectos,
    "### Habilidades",
    ...habilidades,
    "### Experiencia",
    ...experiencia,
    "### Educación",
    educacion.join("\n"),
    "### Contacto",
    [
      `- Email: ${CONTACTO.email}`,
      `- GitHub: ${CONTACTO.github}`,
      `- LinkedIn: ${CONTACTO.linkedin}`,
      `- Sitio: ${SITIO}`,
    ].join("\n"),
  ].join("\n\n");
}

export async function buildPerfil(fecha: Date = new Date()): Promise<string> {
  const [portafolio, ...contenidos] = await Promise.all([seccionPortafolio(), ...CONTENIDOS.map(leerContenido)]);

  const sinPendientes = contenidos.map((contenido) =>
    contenido
      .split("\n")
      .filter((linea) => !linea.includes("TODO"))
      .join("\n")
  );

  return [`Perfil de Iván Solís Manqueo — actualizado ${fecha.toISOString()}`, portafolio, ...sinPendientes].join("\n\n");
}
