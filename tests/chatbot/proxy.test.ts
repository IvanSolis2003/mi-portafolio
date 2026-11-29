import assert from "node:assert/strict";
import test, { TestContext } from "node:test";
import { POST } from "@/app/api/chat/route";

const URL_N8N = "https://n8n.ejemplo.test/webhook/portfolio-chat";
const SECRETO = "secreto-de-prueba";
const ORIGEN = "https://dev.iasmtech.com";

let direccion = 0;

function preparar(t: TestContext, fetchFalso: typeof fetch) {
  process.env.N8N_CHAT_WEBHOOK_URL = URL_N8N;
  process.env.N8N_CHAT_SECRET = SECRETO;
  process.env.CHAT_ALLOWED_ORIGIN = ORIGEN;
  t.mock.method(console, "error", () => {});
  return t.mock.method(globalThis, "fetch", fetchFalso);
}

function solicitud(cuerpo: unknown, cabeceras: Record<string, string> = {}) {
  direccion += 1;
  return new Request(`${ORIGEN}/api/chat`, {
    method: "POST",
    headers: { origin: ORIGEN, "x-forwarded-for": `10.0.0.${direccion}, 172.16.0.1`, ...cabeceras },
    body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo),
  });
}

const valido = { message: "¿Qué stack usa?", sessionId: "test-12345678" };

test("reenvía a n8n con el secreto y devuelve la respuesta", async (t) => {
  const espia = preparar(t, async () => Response.json({ reply: "TypeScript" }));
  const res = await POST(solicitud(valido));

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { reply: "TypeScript" });
  const [url, opciones] = espia.mock.calls[0].arguments as [string, RequestInit];
  assert.equal(url, URL_N8N);
  assert.equal((opciones.headers as Record<string, string>)["X-Chat-Secret"], SECRETO);
  assert.deepEqual(JSON.parse(opciones.body as string), valido);
});

test("rechaza cuerpos inválidos sin llamar a n8n", async (t) => {
  const espia = preparar(t, async () => Response.json({ reply: "x" }));

  for (const cuerpo of ["no es json", { message: "", sessionId: "test-12345678" }, { message: "hola" }]) {
    assert.equal((await POST(solicitud(cuerpo))).status, 400);
  }
  assert.equal(espia.mock.callCount(), 0);
});

test("en producción exige el origen configurado", async (t) => {
  preparar(t, async () => Response.json({ reply: "x" }));
  const entorno = process.env as Record<string, string | undefined>;
  const anterior = entorno.NODE_ENV;
  entorno.NODE_ENV = "production";
  t.after(() => {
    entorno.NODE_ENV = anterior;
  });

  assert.equal((await POST(solicitud(valido, { origin: "https://otro.test" }))).status, 403);
  assert.equal((await POST(solicitud(valido, { origin: "http://localhost:3000" }))).status, 403);
  assert.equal((await POST(solicitud(valido))).status, 200);
  delete process.env.CHAT_ALLOWED_ORIGIN;
  assert.equal((await POST(solicitud(valido))).status, 403);
});

test("bloquea el EEE, Suiza y Reino Unido sin llamar a n8n", async (t) => {
  const espia = preparar(t, async () => Response.json({ reply: "x" }));

  for (const pais of ["DE", "ES", "fr", "NO", "IS", "LI", "CH", "GB", "RE"]) {
    const res = await POST(solicitud(valido, { "x-vercel-ip-country": pais }));
    assert.equal(res.status, 451, pais);
    assert.ok((await res.text()).includes("ivan.solis20.m@gmail.com"));
  }
  assert.equal(espia.mock.callCount(), 0);
});

test("permite el resto de los países y las solicitudes sin país", async (t) => {
  preparar(t, async () => Response.json({ reply: "x" }));

  for (const pais of ["CL", "AR", "US", "MX", "BR"]) {
    assert.equal((await POST(solicitud(valido, { "x-vercel-ip-country": pais }))).status, 200, pais);
  }
  assert.equal((await POST(solicitud(valido))).status, 200);
});

test("responde 429 al cuarto mensaje seguido de la misma IP", async (t) => {
  preparar(t, async () => Response.json({ reply: "x" }));
  const estados: number[] = [];
  for (let i = 0; i < 4; i++) {
    estados.push((await POST(solicitud(valido, { "x-forwarded-for": "192.0.2.50" }))).status);
  }
  assert.deepEqual(estados, [200, 200, 200, 429]);
});

test("convierte los fallos de n8n en 503 sin filtrar la URL ni el secreto", async (t) => {
  const fallos: (typeof fetch)[] = [
    async () => new Response("Forbidden", { status: 403 }),
    async () => new Response("error", { status: 500 }),
    async () => Response.json({}),
    async () => {
      throw new DOMException(`tiempo agotado ${URL_N8N}`, "TimeoutError");
    },
  ];
  for (const fallo of fallos) {
    preparar(t, fallo);
    const res = await POST(solicitud(valido));
    const texto = await res.text();
    assert.equal(res.status, 503);
    assert.ok(texto.includes("ivan.solis20.m@gmail.com"));
    assert.ok(!texto.includes("n8n.ejemplo.test") && !texto.includes(SECRETO));
    t.mock.restoreAll();
  }
});

test("propaga el 400 de n8n", async (t) => {
  preparar(t, async () => Response.json({ error: "Solicitud inválida" }, { status: 400 }));
  const res = await POST(solicitud(valido));

  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { error: "Solicitud inválida" });
});

test("responde 503 si faltan las variables de entorno", async (t) => {
  const espia = preparar(t, async () => Response.json({ reply: "x" }));
  delete process.env.N8N_CHAT_WEBHOOK_URL;

  assert.equal((await POST(solicitud(valido))).status, 503);
  assert.equal(espia.mock.callCount(), 0);
});
