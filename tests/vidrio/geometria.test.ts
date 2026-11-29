import assert from "node:assert/strict";
import test from "node:test";
import { Punto, fracturar, grietaLocal } from "@/lib/vidrio/geometria";

function azarFijo(semilla: number) {
  return () => {
    semilla = (semilla * 16807) % 2147483647;
    return (semilla - 1) / 2147483646;
  };
}

function contiene(poligono: Punto[], [x, y]: Punto): boolean {
  let dentro = false;
  for (let i = 0, j = poligono.length - 1; i < poligono.length; j = i++) {
    const [xi, yi] = poligono[i];
    const [xj, yj] = poligono[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
}

test("los fragmentos cubren toda la pantalla desde cualquier punto de impacto", () => {
  const pantallas = [[390, 844], [1280, 720], [1920, 1080]];
  const impactos = [[0.5, 0.5], [0.02, 0.03], [0.98, 0.95], [0.3, 0.8]];

  for (const [ancho, alto] of pantallas) {
    for (const [fx, fy] of impactos) {
      for (let semilla = 1; semilla <= 5; semilla++) {
        const { poligonos } = fracturar(fx * ancho, fy * alto, ancho, alto, azarFijo(semilla * 97));
        let huecos = 0;
        for (let x = 3.7; x < ancho; x += ancho / 23) {
          for (let y = 5.3; y < alto; y += alto / 23) {
            if (!poligonos.some((poligono) => contiene(poligono, [x, y]))) huecos++;
          }
        }
        assert.equal(huecos, 0, `${ancho}x${alto} impacto ${fx},${fy} semilla ${semilla}`);
      }
    }
  }
});

test("usa menos fragmentos en pantallas angostas", () => {
  const movil = fracturar(100, 100, 390, 844, azarFijo(5)).poligonos.length;
  const escritorio = fracturar(100, 100, 1280, 720, azarFijo(5)).poligonos.length;
  assert.ok(movil < escritorio, `${movil} contra ${escritorio}`);
});

test("la grieta de un golpe parte del punto presionado y respeta su radio", () => {
  const lineas = grietaLocal(200, 150, 100, azarFijo(11));

  assert.ok(lineas.length >= 9);
  assert.deepEqual(lineas[0][0], [200, 150]);
  for (const [x, y] of lineas.flat()) assert.ok(Math.hypot(x - 200, y - 150) <= 120.001);
});
