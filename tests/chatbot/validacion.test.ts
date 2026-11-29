import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { validarSolicitud } from "@/lib/chatbot/validacion";

const sesion = "test-12345678";

const casos: { nombre: string; cuerpo: unknown; valido: boolean }[] = [
  { nombre: "mensaje vacío", cuerpo: { message: "", sessionId: sesion }, valido: false },
  { nombre: "solo espacios", cuerpo: { message: "   ", sessionId: sesion }, valido: false },
  { nombre: "600 caracteres", cuerpo: { message: "a".repeat(600), sessionId: sesion }, valido: true },
  { nombre: "601 caracteres", cuerpo: { message: "a".repeat(601), sessionId: sesion }, valido: false },
  { nombre: "mensaje no textual", cuerpo: { message: 10, sessionId: sesion }, valido: false },
  { nombre: "sin sesión", cuerpo: { message: "hola" }, valido: false },
  { nombre: "sesión de 7", cuerpo: { message: "hola", sessionId: "a".repeat(7) }, valido: false },
  { nombre: "sesión de 8", cuerpo: { message: "hola", sessionId: "a".repeat(8) }, valido: true },
  { nombre: "sesión de 64", cuerpo: { message: "hola", sessionId: "a".repeat(64) }, valido: true },
  { nombre: "sesión de 65", cuerpo: { message: "hola", sessionId: "a".repeat(65) }, valido: false },
  { nombre: "sesión con símbolos", cuerpo: { message: "hola", sessionId: "abc_12345<>" }, valido: false },
  { nombre: "UUID", cuerpo: { message: "hola", sessionId: "7f3c9e2a-5b1d-4c8e-9a6f-1d2e3f4a5b6c" }, valido: true },
];

test("valida el cuerpo en los casos límite", () => {
  for (const caso of casos) {
    assert.equal(validarSolicitud(caso.cuerpo) !== null, caso.valido, caso.nombre);
  }
  assert.equal(validarSolicitud(null), null);
  assert.equal(validarSolicitud("texto"), null);
});

test("recorta los espacios del mensaje y la sesión", () => {
  assert.deepEqual(validarSolicitud({ message: "  hola  ", sessionId: ` ${sesion} ` }), {
    message: "hola",
    sessionId: sesion,
  });
});

test("coincide con el nodo «Validar entrada» del flujo n8n", () => {
  const flujo = JSON.parse(readFileSync(path.join(process.cwd(), "n8n", "portfolio-chat.workflow.json"), "utf8"));
  const nodo = flujo.nodes.find((item: { name: string }) => item.name === "Validar entrada");
  const ejecutar = new Function("$input", nodo.parameters.jsCode);

  for (const caso of casos) {
    const [salida] = ejecutar({ first: () => ({ json: { body: caso.cuerpo } }) });
    assert.equal(salida.json.valid, caso.valido, caso.nombre);
  }
});
