import assert from "node:assert/strict";
import test from "node:test";
import type { IndicadorChile } from "@/lib/indicadores";
import { describirVigencias, fechaCorta, mesCorto } from "@/lib/vigenciaIndicadores";

function indicador(codigo: string, vigencia: string): IndicadorChile {
  return { codigo, etiqueta: codigo.toUpperCase(), valor: "1", vigencia };
}

const diarios = (fecha: string) => [indicador("uf", fecha), indicador("dolar", fecha), indicador("euro", fecha)];

test("el rótulo general usa solo los indicadores diarios", () => {
  const vigencias = describirVigencias([...diarios("2026-12-24"), indicador("utm", "2026-12-01"), indicador("ipc", "2026-11-01")]);

  assert.equal(vigencias.rotulo, "24 dic");
  assert.deepEqual(vigencias.fechas, { utm: "dic", ipc: "nov" });
});

test("el IPC del mes anterior lleva su mes aunque los diarios sean más nuevos", () => {
  const vigencias = describirVigencias([indicador("uf", "2026-01-02"), indicador("ipc", "2025-12-01")]);

  assert.equal(vigencias.rotulo, "2 ene");
  assert.equal(vigencias.fechas.ipc, "dic");
});

test("si las fechas diarias difieren, no hay rótulo general y cada una lleva la suya", () => {
  const vigencias = describirVigencias([
    indicador("uf", "2026-12-24"),
    indicador("dolar", "2026-12-23"),
    indicador("euro", "2026-12-23"),
    indicador("ipc", "2026-11-01"),
  ]);

  assert.equal(vigencias.rotulo, null);
  assert.deepEqual(vigencias.fechas, { uf: "24 dic", dolar: "23 dic", euro: "23 dic", ipc: "nov" });
});

test("sin indicadores diarios no hay rótulo", () => {
  const vigencias = describirVigencias([indicador("utm", "2026-12-01")]);

  assert.equal(vigencias.rotulo, null);
  assert.deepEqual(vigencias.fechas, { utm: "dic" });
});

test("las fechas no cambian de día ni de mes con la zona horaria", (t) => {
  const anterior = process.env.TZ;
  t.after(() => {
    if (anterior === undefined) delete process.env.TZ;
    else process.env.TZ = anterior;
  });

  for (const zona of ["America/Santiago", "America/Los_Angeles", "Pacific/Auckland"]) {
    process.env.TZ = zona;
    assert.equal(mesCorto("2026-11-01"), "nov", zona);
    assert.equal(fechaCorta("2026-12-01"), "1 dic", zona);
    assert.equal(fechaCorta("2026-12-31T00:00:00.000Z"), "31 dic", zona);
  }
});

test("ignora las fechas inválidas", () => {
  assert.equal(fechaCorta("mañana"), null);
  assert.equal(mesCorto("2026-13-01"), null);
  assert.equal(describirVigencias([indicador("ipc", "x")]).fechas.ipc, undefined);
});
