import assert from "node:assert/strict";
import test from "node:test";
import { pedirRespuesta } from "@/lib/chatbot/cliente";

const senal = new AbortController().signal;

test("traduce los estados del proxy a códigos de error", async (t) => {
  const casos = [
    [429, "limite"],
    [451, "region"],
    [503, "noDisponible"],
    [500, "noDisponible"],
  ] as const;
  for (const [estado, codigo] of casos) {
    t.mock.method(globalThis, "fetch", async () => new Response("{}", { status: estado }));
    assert.equal((await pedirRespuesta("hola", "test-12345678", senal)).error, codigo);
    t.mock.restoreAll();
  }
});

test("convierte la respuesta del proxy en un mensaje", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({ messageId: "abc", reply: "Hola", projects: ["iasocial"], suggestions: ["Más"], action: "cv" })
  );

  assert.deepEqual(await pedirRespuesta("hola", "test-12345678", senal), {
    rol: "asistente",
    texto: "Hola",
    messageId: "abc",
    proyectos: ["iasocial"],
    sugerencias: ["Más"],
    accion: "cv",
  });
});

test("un fallo de red o una respuesta vacía quedan como no disponible", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Promise.reject(new TypeError("sin red")));
  assert.equal((await pedirRespuesta("hola", "test-12345678", senal)).error, "noDisponible");
  t.mock.restoreAll();

  t.mock.method(globalThis, "fetch", async () => Response.json({ reply: "  " }));
  assert.equal((await pedirRespuesta("hola", "test-12345678", senal)).error, "noDisponible");
});
