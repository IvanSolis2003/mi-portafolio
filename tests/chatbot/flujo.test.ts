import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const flujo = JSON.parse(readFileSync(path.join(process.cwd(), "n8n", "portfolio-chat.workflow.json"), "utf8"));

interface Nodo {
  name: string;
  type: string;
  typeVersion: number;
  parameters: { modelName?: string; options?: Record<string, unknown> };
}

function nodo(nombre: string): Nodo {
  const encontrado = flujo.nodes.find((item: Nodo) => item.name === nombre);
  assert.ok(encontrado, nombre);
  return encontrado;
}

test("no captura contactos ni usa herramientas", () => {
  assert.ok(!flujo.nodes.some((item: Nodo) => /discord/i.test(item.type)));
  assert.ok(!JSON.stringify(flujo).includes("notificar_contacto"));
  assert.ok(!JSON.stringify(flujo.connections).includes("ai_tool"));
  const mensaje = String(nodo("Agente portafolio").parameters.options?.systemMessage);
  assert.ok(mensaje.includes("Nunca pidas nombre, email, teléfono"));
  assert.ok(mensaje.includes("{{ $('Obtener perfil').item.json.perfil }}"));
});

test("el agente admite funcionar sin herramientas y responde sin streaming", () => {
  assert.ok(nodo("Agente portafolio").typeVersion >= 3);
  assert.equal(nodo("Agente portafolio").parameters.options?.enableStreaming, false);
});

test("usa Flash-Lite con margen de tokens para el razonamiento", () => {
  assert.equal(nodo("Gemini").parameters.modelName, "models/gemini-3.5-flash-lite");
  assert.ok(Number(nodo("Gemini").parameters.options?.maxOutputTokens) >= 2048);
});

test("no guarda las ejecuciones correctas y corta antes que el proxy", () => {
  assert.equal(flujo.settings.saveDataSuccessExecution, "none");
  assert.ok(flujo.settings.executionTimeout < 30);
});

test("las conexiones apuntan a nodos que existen", () => {
  const nombres = new Set(flujo.nodes.map((item: Nodo) => item.name));
  const conexiones = flujo.connections as Record<string, Record<string, { node: string }[][]>>;
  for (const [origen, salidas] of Object.entries(conexiones)) {
    assert.ok(nombres.has(origen), origen);
    for (const destino of Object.values(salidas).flat(2)) assert.ok(nombres.has(destino.node), destino.node);
  }
});
