import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { validarContacto, validarSolicitud, validarVoto } from "@/lib/chatbot/validacion";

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

function ejecutarNodo(archivo: string, nombre: string, body: unknown): boolean {
  const flujo = JSON.parse(readFileSync(path.join(process.cwd(), "n8n", archivo), "utf8"));
  const nodo = flujo.nodes.find((item: { name: string }) => item.name === nombre);
  const [salida] = new Function("$input", nodo.parameters.jsCode)({ first: () => ({ json: { body } }) });
  return salida.json.valid;
}

test("el contacto valida igual que el nodo de n8n", () => {
  const base = { nombre: "Ana", email: "ana@ejemplo.cl", motivo: "Necesito un sitio web" };
  const contactos = [
    base,
    { ...base, nombre: "A" },
    { ...base, nombre: "An" },
    { ...base, email: "ana@ejemplo" },
    { ...base, email: "ana ejemplo@x.cl" },
    { ...base, motivo: "123456789" },
    { ...base, motivo: "1234567890" },
    { ...base, motivo: "   corto   " },
  ];
  for (const cuerpo of contactos) {
    assert.equal(
      validarContacto(cuerpo) !== null,
      ejecutarNodo("portfolio-chat-eventos.workflow.json", "Validar contacto", cuerpo),
      JSON.stringify(cuerpo)
    );
  }
  assert.equal(validarContacto({ ...base, motivo: "a".repeat(501) }), null);
  assert.equal(validarContacto({ ...base, nombre: "a".repeat(81) }), null);
  assert.equal(validarContacto({ ...base, sessionId: "<script>" })?.sessionId, "");
});

test("el voto valida igual que el nodo de n8n", () => {
  const id = "7f3c9e2a-5b1d-4c8e-9a6f-1d2e3f4a5b6c";
  for (const cuerpo of [{ messageId: id, rating: 1 }, { messageId: id, rating: -1 }, { messageId: id, rating: 2 }, { messageId: "x", rating: 1 }]) {
    assert.equal(
      validarVoto(cuerpo) !== null,
      ejecutarNodo("portfolio-chat-eventos.workflow.json", "Validar feedback", cuerpo),
      JSON.stringify(cuerpo)
    );
  }
});

test("el chat v2 acepta lo que envía el proxy", () => {
  const cuerpo = { message: "hola", sessionId: sesion, messageId: crypto.randomUUID() };
  assert.equal(ejecutarNodo("portfolio-chat-v2.workflow.json", "Validar entrada", cuerpo), true);
  assert.equal(ejecutarNodo("portfolio-chat-v2.workflow.json", "Validar entrada", { ...cuerpo, messageId: "" }), false);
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
