export type Segmento =
  | { tipo: "texto"; valor: string }
  | { tipo: "enlace"; valor: string; href: string }
  | { tipo: "negrita"; hijos: Segmento[] };

const PATRON_NEGRITA = /\*\*(.+?)\*\*/g;
const PATRON_ENLACE = /(https:\/\/[^\s<>"'`]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+)/g;
const PUNTUACION_FINAL = /[.,;:!?)\]}*]+$/;

function segmentarEnlaces(texto: string): Segmento[] {
  return texto.split(PATRON_ENLACE).flatMap((parte, indice): Segmento[] => {
    if (!parte) return [];
    if (indice % 2 === 0) return [{ tipo: "texto", valor: parte }];
    if (!parte.startsWith("https://")) return [{ tipo: "enlace", valor: parte, href: `mailto:${parte}` }];
    const url = parte.replace(PUNTUACION_FINAL, "");
    const resto = parte.slice(url.length);
    return [
      { tipo: "enlace", valor: url, href: url },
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
