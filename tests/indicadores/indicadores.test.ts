import assert from "node:assert/strict";
import test from "node:test";
import { normalizarIndicadores } from "@/lib/indicadores";

const respuesta = {
  indicadores: [
    { indicador: "uf", valor: "41606.18", unidad: "CLP", fecha_vigencia: "2026-12-22" },
    { indicador: "dolar", valor: "951.5", unidad: "CLP", fecha_vigencia: "2026-12-21" },
    { indicador: "ipc", valor: "0.3", unidad: "porcentaje_mensual", fecha_vigencia: "2026-11-01" },
    { indicador: "otro", valor: "1", unidad: "CLP", fecha_vigencia: "2026-12-22" },
  ],
};

test("ordena los indicadores conocidos y descarta los desconocidos", () => {
  const datos = normalizarIndicadores(respuesta);
  assert.deepEqual(datos?.indicadores.map((indicador) => indicador.codigo), ["uf", "dolar", "ipc"]);
});

test("da formato chileno a los pesos y al porcentaje", () => {
  const datos = normalizarIndicadores(respuesta);
  const valores = Object.fromEntries((datos?.indicadores ?? []).map((indicador) => [indicador.codigo, indicador.valor]));
  assert.match(valores.uf, /^\$41\.606,18$/);
  assert.match(valores.dolar, /^\$951,50$/);
  assert.equal(valores.ipc, "0,3 %");
});

test("la vigencia es la fecha más reciente", () => {
  assert.equal(normalizarIndicadores(respuesta)?.vigencia, "2026-12-22");
});

test("ignora un valor que no es número", () => {
  const datos = normalizarIndicadores({ indicadores: [{ indicador: "uf", valor: "abc", fecha_vigencia: "2026-12-22" }, { indicador: "utm", valor: "69000", fecha_vigencia: "2026-12-01" }] });
  assert.deepEqual(datos?.indicadores.map((indicador) => indicador.codigo), ["utm"]);
});

test("devuelve null con una respuesta inválida o vacía", () => {
  assert.equal(normalizarIndicadores(null), null);
  assert.equal(normalizarIndicadores({}), null);
  assert.equal(normalizarIndicadores({ indicadores: "x" }), null);
  assert.equal(normalizarIndicadores({ indicadores: [] }), null);
  assert.equal(normalizarIndicadores({ indicadores: [{ indicador: "uf" }] }), null);
});
