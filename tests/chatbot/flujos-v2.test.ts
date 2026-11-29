import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

interface Nodo {
  name: string;
  type: string;
  typeVersion: number;
  parameters: Record<string, unknown> & { options?: Record<string, unknown> };
}

interface Flujo {
  nodes: Nodo[];
  connections: Record<string, Record<string, { node: string }[][]>>;
  settings: Record<string, unknown>;
}

function cargar(archivo: string): Flujo {
  return JSON.parse(readFileSync(path.join(process.cwd(), "n8n", archivo), "utf8"));
}

const chat = cargar("portfolio-chat-v2.workflow.json");
const eventos = cargar("portfolio-chat-eventos.workflow.json");

function nodo(flujo: Flujo, nombre: string): Nodo {
  const encontrado = flujo.nodes.find((item) => item.name === nombre);
  assert.ok(encontrado, nombre);
  return encontrado;
}

const destinos = (flujo: Flujo, origen: string) => flujo.connections[origen].main.map((salida) => salida.map((d) => d.node));

test("el agente v2 funciona sin herramientas y entrega salida estructurada", () => {
  const agente = nodo(chat, "Agente portafolio");
  assert.ok(agente.typeVersion >= 3);
  assert.equal(agente.parameters.hasOutputParser, true);
  assert.equal(agente.parameters.options?.enableStreaming, false);
  assert.ok(!JSON.stringify(chat.connections).includes("ai_tool"));
  assert.equal(chat.connections["Formato de respuesta"].ai_outputParser[0][0].node, "Agente portafolio");
});

test("el esquema de salida exige los cuatro campos", () => {
  const esquema = JSON.parse(String(nodo(chat, "Formato de respuesta").parameters.inputSchema));
  assert.deepEqual(esquema.required, ["reply", "projects", "suggestions", "action"]);
  assert.deepEqual(esquema.properties.action.enum, ["none", "contact", "cv"]);
});

test("usa el modelo del plan gratuito con margen para el razonamiento", () => {
  const gemini = nodo(chat, "Gemini");
  assert.equal(gemini.parameters.modelName, "models/gemini-3.5-flash-lite");
  assert.ok(Number(gemini.parameters.options?.maxOutputTokens) >= 2048);
});

test("los flujos v2 no guardan las ejecuciones correctas", () => {
  assert.equal(chat.settings.saveDataSuccessExecution, "none");
  assert.equal(eventos.settings.saveDataSuccessExecution, "none");
  assert.equal(eventos.settings.timezone, "America/Santiago");
  assert.ok(Number(chat.settings.executionTimeout) < 30);
});

test("las conexiones apuntan a nodos que existen", () => {
  for (const flujo of [chat, eventos]) {
    const nombres = new Set(flujo.nodes.map((item) => item.name));
    for (const [origen, salidas] of Object.entries(flujo.connections)) {
      assert.ok(nombres.has(origen), origen);
      for (const destino of Object.values(salidas).flat(2)) assert.ok(nombres.has(destino.node), destino.node);
    }
  }
});

test("el contacto se guarda antes de avisar a Discord", () => {
  assert.deepEqual(destinos(eventos, "¿Contacto válido?")[0], ["Guardar contacto"]);
  assert.deepEqual(destinos(eventos, "Guardar contacto"), [["Avisar en Discord"]]);
  assert.deepEqual(destinos(eventos, "Avisar en Discord"), [["Contacto OK"], ["Contacto error"]]);
});

test("el aviso de Discord neutraliza menciones y enlaces disfrazados", () => {
  const expresion = String(nodo(eventos, "Avisar en Discord").parameters.content).replace(/^=\{\{/, "").replace(/\}\}$/, "");
  const datos = {
    nombre: "@everyone",
    email: "persona@ejemplo.cl",
    motivo: "Hola @here <@123> <#456> [clic](https://malo.test)",
  };
  const aviso: string = new Function("$", `return ${expresion}`)(() => ({ item: { json: datos } }));

  assert.ok(!/@(everyone|here)/.test(aviso));
  assert.ok(!aviso.includes("<@") && !aviso.includes("<#") && !aviso.includes("]("));
  assert.ok(aviso.includes("**Email:** persona@ejemplo.cl"));
  assert.ok(aviso.startsWith("📩 **Nuevo contacto desde el chatbot del portafolio**\n**Nombre:** "));
});
