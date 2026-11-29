import assert from "node:assert/strict";
import test from "node:test";
import { enviarContacto, pedirRespuesta } from "@/lib/chatbot/cliente";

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

test("el contacto informa si el envío funcionó e incluye la trampa", async (t) => {
  const datos = { nombre: "Ana", email: "ana@ejemplo.cl", motivo: "Necesito un sitio", sessionId: "", website: "" };
  const espia = t.mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));

  assert.equal(await enviarContacto(datos), true);
  const [ruta, opciones] = espia.mock.calls[0].arguments as unknown as [string, RequestInit];
  assert.equal(ruta, "/api/chat/contact");
  assert.deepEqual(JSON.parse(opciones.body as string), datos);
  t.mock.restoreAll();

  t.mock.method(globalThis, "fetch", async () => new Response("{}", { status: 503 }));
  assert.equal(await enviarContacto(datos), false);
  t.mock.restoreAll();

  t.mock.method(globalThis, "fetch", async () => Promise.reject(new TypeError("sin red")));
  assert.equal(await enviarContacto(datos), false);
});

test("un fallo de red o una respuesta vacía quedan como no disponible",async (t) => {
  t.mock.method(globalThis, "fetch", async () => Promise.reject(new TypeError("sin red")));
  assert.equal((await pedirRespuesta("hola", "test-12345678", senal)).error, "noDisponible");
  t.mock.restoreAll();

  t.mock.method(globalThis, "fetch", async () => Response.json({ reply: "  " }));
  assert.equal((await pedirRespuesta("hola", "test-12345678", senal)).error, "noDisponible");
});
