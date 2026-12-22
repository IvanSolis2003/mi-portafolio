import assert from "node:assert/strict";
import test from "node:test";
import { condicionDe, normalizarClima, ubicacionDe, UBICACION_POR_DEFECTO } from "@/lib/clima";

test("lee la ubicación de las cabeceras de Vercel y redondea las coordenadas", () => {
  const cabeceras = new Headers({
    "x-vercel-ip-latitude": "-33.4489",
    "x-vercel-ip-longitude": "-70.6693",
    "x-vercel-ip-city": "Santiago",
  });
  assert.deepEqual(ubicacionDe(cabeceras), { latitud: -33.4, longitud: -70.7, ciudad: "Santiago" });
});

test("decodifica la ciudad con tildes", () => {
  const cabeceras = new Headers({
    "x-vercel-ip-latitude": "-41.47",
    "x-vercel-ip-longitude": "-72.94",
    "x-vercel-ip-city": "Puerto%20Montt",
  });
  assert.equal(ubicacionDe(cabeceras).ciudad, "Puerto Montt");
});

test("sin cabeceras usa Talca", () => {
  assert.deepEqual(ubicacionDe(new Headers()), UBICACION_POR_DEFECTO);
});

test("coordenadas inválidas o fuera de rango usan Talca", () => {
  assert.deepEqual(ubicacionDe(new Headers({ "x-vercel-ip-latitude": "abc", "x-vercel-ip-longitude": "1" })), UBICACION_POR_DEFECTO);
  assert.deepEqual(ubicacionDe(new Headers({ "x-vercel-ip-latitude": "120", "x-vercel-ip-longitude": "1" })), UBICACION_POR_DEFECTO);
});

test("una ciudad ilegible se reemplaza por un texto neutro", () => {
  const cabeceras = new Headers({ "x-vercel-ip-latitude": "-33.4", "x-vercel-ip-longitude": "-70.6", "x-vercel-ip-city": "%E0%A4%A" });
  assert.equal(ubicacionDe(cabeceras).ciudad, "tu ubicación");
});

test("traduce los códigos del clima", () => {
  assert.deepEqual(condicionDe(0), { descripcion: "Despejado", icono: "sol" });
  assert.deepEqual(condicionDe(3), { descripcion: "Nublado", icono: "nube" });
  assert.deepEqual(condicionDe(63), { descripcion: "Lluvia", icono: "lluvia" });
  assert.deepEqual(condicionDe(95), { descripcion: "Tormenta", icono: "tormenta" });
  assert.equal(condicionDe(200).descripcion, "Sin datos");
});

test("normaliza la respuesta de Open-Meteo", () => {
  const clima = normalizarClima({ current: { temperature_2m: 23.6, weather_code: 1 } }, "Talca");
  assert.deepEqual(clima, { ciudad: "Talca", temperatura: 24, descripcion: "Mayormente despejado", icono: "sol" });
});

test("rechaza una respuesta sin temperatura o con tipos incorrectos", () => {
  assert.equal(normalizarClima(null, "Talca"), null);
  assert.equal(normalizarClima({}, "Talca"), null);
  assert.equal(normalizarClima({ current: { temperature_2m: "23", weather_code: 1 } }, "Talca"), null);
});
