export type Punto = [number, number];

export interface Fractura {
  anillos: Punto[][];
  poligonos: Punto[][];
  alcance: number;
}

const ESCALA_ANILLOS = [0, 0.03, 0.07, 0.125, 0.2, 0.31, 0.45, 0.63, 0.83, 1];
const ANCHO_MOVIL = 640;

export function fracturar(x: number, y: number, ancho: number, alto: number, azar: () => number = Math.random): Fractura {
  const radios = ancho < ANCHO_MOVIL ? 17 : 26;
  const esquinas: Punto[] = [[0, 0], [ancho, 0], [0, alto], [ancho, alto]];
  const alcance = Math.max(...esquinas.map(([a, b]) => Math.hypot(a - x, b - y))) * 1.25;
  const angulos = Array.from({ length: radios }, (_, j) => ((j + (azar() - 0.5) * 0.8) / radios) * Math.PI * 2);

  const anillos = ESCALA_ANILLOS.map((fraccion, i) =>
    angulos.map((angulo): Punto => {
      if (i === 0) return [x, y];
      const exterior = i === ESCALA_ANILLOS.length - 1;
      const radio = fraccion * alcance * (exterior ? 1 : 1 + (azar() - 0.5) * 0.34);
      const giro = angulo + (exterior ? 0 : (azar() - 0.5) * 0.1);
      return [x + Math.cos(giro) * radio, y + Math.sin(giro) * radio];
    })
  );

  const poligonos: Punto[][] = [];
  for (let i = 0; i < anillos.length - 1; i++) {
    for (let j = 0; j < radios; j++) {
      const k = (j + 1) % radios;
      const a = anillos[i][j];
      const b = anillos[i + 1][j];
      const c = anillos[i + 1][k];
      const d = anillos[i][k];
      if (i === 0) poligonos.push([a, b, c]);
      else if (azar() > 0.4) poligonos.push([a, b, c], [a, c, d]);
      else poligonos.push([a, b, c, d]);
    }
  }

  return { anillos, poligonos, alcance };
}

export function grietaLocal(x: number, y: number, radio: number, azar: () => number = Math.random): Punto[][] {
  const rayos = 9 + Math.floor(azar() * 5);
  const brazos = Array.from({ length: rayos }, (_, j) => {
    let angulo = ((j + azar() * 0.7) / rayos) * Math.PI * 2;
    const largo = radio * (0.4 + azar() * 0.8);
    const brazo: Punto[] = [[x, y]];
    for (let paso = 1; paso <= 4; paso++) {
      angulo += (azar() - 0.5) * 0.22;
      const distancia = (largo * paso) / 4;
      brazo.push([x + Math.cos(angulo) * distancia, y + Math.sin(angulo) * distancia]);
    }
    return brazo;
  });

  const uniones = [1, 2].flatMap((nivel) =>
    brazos.flatMap((brazo, j) => (azar() > 0.35 ? [[brazo[nivel], brazos[(j + 1) % rayos][nivel]]] : []))
  );

  return [...brazos, ...uniones];
}
