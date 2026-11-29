export type Segmento =
  | { tipo: "texto"; valor: string }
  | { tipo: "enlace"; valor: string; href: string }
  | { tipo: "negrita"; hijos: Segmento[] };

export type Bloque = { tipo: "parrafo"; texto: string } | { tipo: "lista"; elementos: string[] };

const PATRON_NEGRITA = /\*\*(.+?)\*\*/g;
const PATRON_ENLACE = /(https:\/\/[^\s<>"'`]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)/g;
const PUNTUACION_FINAL = /[.,;:!?)\]}*]+$/;
const PATRON_VINETA = /^\s*[-•*]\s+(.*)$/;
const PATRON_PALABRA = /\s*(?:[-•*]\s+)?\S+/g;

function etiquetaEnlace(url: string): string {
  try {
    return `${new URL(url).hostname.replace(/^www\./, "")} ↗`;
  } catch {
    return "Ver enlace ↗";
  }
}

function segmentarEnlaces(texto: string): Segmento[] {
  return texto.split(PATRON_ENLACE).flatMap((parte, indice): Segmento[] => {
    if (!parte) return [];
    if (indice % 2 === 0) return [{ tipo: "texto", valor: parte }];
    if (!parte.startsWith("https://")) return [{ tipo: "enlace", valor: parte, href: `mailto:${parte}` }];
    const url = parte.replace(PUNTUACION_FINAL, "");
    const resto = parte.slice(url.length);
    return [
      { tipo: "enlace", valor: etiquetaEnlace(url), href: url },
      ...(resto ? [{ tipo: "texto" as const, valor: resto }] : []),
    ];
  });
}

export function segmentar(texto: string): Segmento[] {
  return texto.split(PATRON_NEGRITA).flatMap((parte, indice): Segmento[] => {
    if (!parte) return [];
    if (indice % 2 === 1) return [{ tipo: "negrita", hijos: segmentarEnlaces(parte) }];
    return segmentarEnlaces(parte);
  });
}

export function separarBloques(texto: string): Bloque[] {
  const bloques: Bloque[] = [];
  let separado = false;
  for (const linea of texto.split(/\r?\n/)) {
    if (!linea.trim()) {
      separado = true;
      continue;
    }
    const vineta = linea.match(PATRON_VINETA);
    const ultimo = bloques.at(-1);
    if (vineta) {
      if (ultimo?.tipo === "lista") ultimo.elementos.push(vineta[1]);
      else bloques.push({ tipo: "lista", elementos: [vineta[1]] });
    } else if (ultimo?.tipo === "parrafo" && !separado) {
      ultimo.texto += `\n${linea}`;
    } else {
      bloques.push({ tipo: "parrafo", texto: linea });
    }
    separado = false;
  }
  return bloques;
}

export function contarPalabras(texto: string): number {
  return texto.match(PATRON_PALABRA)?.length ?? 0;
}

export function primerasPalabras(texto: string, cantidad: number): string {
  const parcial = (texto.match(PATRON_PALABRA) ?? []).slice(0, cantidad).join("");
  const marcas = parcial.split("**").length - 1;
  return marcas % 2 ? `${parcial}**` : parcial;
}

export function sinMarcas(texto: string): string {
  return texto.replaceAll("**", "");
}
