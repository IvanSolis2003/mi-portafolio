import assert from "node:assert/strict";
import test, { TestContext } from "node:test";
import { POST as contacto } from "@/app/api/chat/contact/route";
import { POST as voto } from "@/app/api/chat/feedback/route";
import { POST as chat } from "@/app/api/chat/route";

const URL_N8N = "https://n8n.ejemplo.test/webhook/portfolio-chat-v2";
const URL_CONTACTO = "https://n8n.ejemplo.test/webhook/portfolio-contact";
const URL_VOTO = "https://n8n.ejemplo.test/webhook/portfolio-feedback";
const FORMULARIO = "https://formspree.io/";
const SECRETO = "secreto-de-prueba";
const ORIGEN = "https://dev.iasmtech.com";

let direccion = 0;

function preparar(t: TestContext, fetchFalso: (url: string, opciones: RequestInit) => Promise<Response>) {
  process.env.N8N_CHAT_WEBHOOK_URL = URL_N8N;
  process.env.N8N_CONTACT_WEBHOOK_URL = URL_CONTACTO;
  process.env.N8N_FEEDBACK_WEBHOOK_URL = URL_VOTO;
  process.env.N8N_CHAT_SECRET = SECRETO;
  process.env.CHAT_ALLOWED_ORIGIN = ORIGEN;
  t.mock.method(console, "error", () => {});
  return t.mock.method(globalThis, "fetch", fetchFalso as typeof fetch);
}

function solicitud(cuerpo: unknown, cabeceras: Record<string, string> = {}) {
  direccion += 1;
  return new Request(`${ORIGEN}/api/chat`, {
    method: "POST",
    headers: { origin: ORIGEN, "x-forwarded-for": `10.0.${Math.floor(direccion / 250)}.${direccion % 250}, 172.16.0.1`, ...cabeceras },
    body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo),
  });
}

const valido = { message: "¿Qué stack usa?", sessionId: "test-12345678" };
const respuestaV2 = {
  messageId: "el-de-n8n-se-ignora",
  reply: "TypeScript",
  projects: ["iasocial", "no-existe", "plantfolio", "rutinia"],
  suggestions: ["Una", "", "Dos", "x".repeat(61), "Tres", "Cuatro"],
  action: "borrar-todo",
};
const datos = { nombre: "Ana Pérez", email: "ana@ejemplo.cl", motivo: "Necesito un sitio web", sessionId: "test-12345678" };
const calificacion = { messageId: "7f3c9e2a-5b1d-4c8e-9a6f-1d2e3f4a5b6c", rating: 1 };

test("reenvía a n8n con messageId y secreto, y normaliza la respuesta", async (t) => {
  const espia = preparar(t, async () => Response.json(respuestaV2));
  const res = await chat(solicitud(valido));
  const cuerpo = await res.json();

  assert.equal(res.status, 200);
  const [url, opciones] = espia.mock.calls[0].arguments as unknown as [string, RequestInit];
  const enviado = JSON.parse(opciones.body as string);
  assert.equal(url, URL_N8N);
  assert.equal((opciones.headers as Record<string, string>)["X-Chat-Secret"], SECRETO);
  assert.match(enviado.messageId, /^[0-9a-f-]{36}$/);
  assert.deepEqual({ message: enviado.message, sessionId: enviado.sessionId }, valido);
  assert.deepEqual(cuerpo, {
    messageId: enviado.messageId,
    reply: "TypeScript",
    projects: ["iasocial", "plantfolio"],
    suggestions: ["Una", "Dos", "Tres"],
    action: "none",
  });
});

test("completa las respuestas con formato v1", async (t) => {
  preparar(t, async () => Response.json({ reply: "Hola" }));
  const cuerpo = await (await chat(solicitud(valido))).json();

  assert.deepEqual([cuerpo.reply, cuerpo.projects, cuerpo.suggestions, cuerpo.action], ["Hola", [], [], "none"]);
});

test("recorta respuestas demasiado largas", async (t) => {
  preparar(t, async () => Response.json({ reply: "a".repeat(2500), action: "cv" }));
  const cuerpo = await (await chat(solicitud(valido))).json();

  assert.equal(cuerpo.reply.length, 2000);
  assert.equal(cuerpo.action, "cv");
});

test("rechaza cuerpos inválidos sin llamar a n8n", async (t) => {
  const espia = preparar(t, async () => Response.json({ reply: "x" }));

  for (const cuerpo of ["no es json", { message: "", sessionId: "test-12345678" }, { message: "hola" }]) {
    assert.equal((await chat(solicitud(cuerpo))).status, 400);
  }
  assert.equal(espia.mock.callCount(), 0);
});

test("en producción las tres rutas exigen el origen configurado", async (t) => {
  preparar(t, async () => Response.json({ reply: "x" }));
  const entorno = process.env as Record<string, string | undefined>;
  const anterior = entorno.NODE_ENV;
  entorno.NODE_ENV = "production";
  t.after(() => {
    entorno.NODE_ENV = anterior;
  });

  for (const [ruta, cuerpo] of [[chat, valido], [contacto, datos], [voto, calificacion]] as const) {
    assert.equal((await ruta(solicitud(cuerpo, { origin: "https://otro.test" }))).status, 403);
    assert.equal((await ruta(solicitud(cuerpo, { origin: "http://localhost:3000" }))).status, 403);
  }
  assert.equal((await chat(solicitud(valido))).status, 200);
  delete process.env.CHAT_ALLOWED_ORIGIN;
  assert.equal((await chat(solicitud(valido))).status, 403);
});

test("el chat bloquea el EEE, Suiza y Reino Unido sin llamar a n8n", async (t) => {
  const espia = preparar(t, async () => Response.json({ reply: "x" }));

  for (const pais of ["DE", "ES", "fr", "NO", "IS", "LI", "CH", "GB", "RE"]) {
    assert.equal((await chat(solicitud(valido, { "x-vercel-ip-country": pais }))).status, 451, pais);
  }
  assert.equal(espia.mock.callCount(), 0);
  for (const pais of ["CL", "AR", "US", "MX", "BR"]) {
    assert.equal((await chat(solicitud(valido, { "x-vercel-ip-country": pais }))).status, 200, pais);
  }
});

test("el chat responde 429 al cuarto mensaje seguido de la misma IP", async (t) => {
  preparar(t, async () => Response.json({ reply: "x" }));
  const estados: number[] = [];
  for (let i = 0; i < 4; i++) {
    estados.push((await chat(solicitud(valido, { "x-forwarded-for": "192.0.2.50" }))).status);
  }
  assert.deepEqual(estados, [200, 200, 200, 429]);
});

test("el chat convierte los fallos en 503 sin filtrar la URL ni el secreto", async (t) => {
  const fallos = [
    async () => new Response("Forbidden", { status: 403 }),
    async () => new Response("error", { status: 500 }),
    async () => Response.json({}),
    async (): Promise<Response> => {
      throw new DOMException(`tiempo agotado ${URL_N8N}`, "TimeoutError");
    },
  ];
  for (const fallo of fallos) {
    preparar(t, fallo);
    const res = await chat(solicitud(valido));
    assert.equal(res.status, 503);
    assert.deepEqual(await res.json(), { error: "unavailable" });
    t.mock.restoreAll();
  }
});

test("el chat propaga el 400 de n8n y responde 503 sin configuración", async (t) => {
  const espia = preparar(t, async () => Response.json({ error: "Solicitud inválida" }, { status: 400 }));
  const res = await chat(solicitud(valido));
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { error: "Solicitud inválida" });

  delete process.env.N8N_CHAT_WEBHOOK_URL;
  assert.equal((await chat(solicitud(valido))).status, 503);
  assert.equal(espia.mock.callCount(), 1);
});

test("el contacto usa el formulario del sitio y además avisa a n8n", async (t) => {
  const espia = preparar(t, async () => Response.json({ ok: true }));
  const res = await contacto(solicitud({ ...datos, website: "" }));

  assert.equal(res.status, 200);
  const llamadas = espia.mock.calls.map((llamada) => llamada.arguments as unknown as [string, RequestInit]);
  const correo = llamadas.find(([url]) => url.startsWith(FORMULARIO));
  const aviso = llamadas.find(([url]) => url === URL_CONTACTO);
  assert.ok(correo && aviso);
  assert.equal(JSON.parse(correo[1].body as string).message, datos.motivo);
  assert.ok(!JSON.stringify(correo[1].headers).includes(SECRETO));
  assert.deepEqual(JSON.parse(aviso[1].body as string), datos);
});

test("el honeypot responde 200 sin reenviar nada", async (t) => {
  const espia = preparar(t, async () => Response.json({ ok: true }));
  const res = await contacto(solicitud({ ...datos, website: "http://spam.test" }));

  assert.equal(res.status, 200);
  assert.equal(espia.mock.callCount(), 0);
});

test("el contacto basta con que uno de los dos envíos funcione", async (t) => {
  preparar(t, async (url) => (url.startsWith(FORMULARIO) ? new Response("no", { status: 403 }) : Response.json({ ok: true })));
  assert.equal((await contacto(solicitud(datos))).status, 200);
  t.mock.restoreAll();

  preparar(t, async (url) => (url.startsWith(FORMULARIO) ? Response.json({ ok: true }) : new Response("no", { status: 503 })));
  assert.equal((await contacto(solicitud(datos))).status, 200);
  t.mock.restoreAll();

  preparar(t, async () => new Response("no", { status: 500 }));
  assert.equal((await contacto(solicitud(datos))).status, 503);
});

test("el contacto limita a 3 envíos por hora por IP", async (t) => {
  preparar(t, async () => Response.json({ ok: true }));
  const estados: number[] = [];
  for (let i = 0; i < 4; i++) {
    estados.push((await contacto(solicitud(datos, { "x-forwarded-for": "192.0.2.60" }))).status);
  }
  assert.deepEqual(estados, [200, 200, 200, 429]);
});

test("el contacto rechaza datos inválidos", async (t) => {
  const espia = preparar(t, async () => Response.json({ ok: true }));
  for (const cuerpo of [{ ...datos, nombre: "A" }, { ...datos, email: "ana@" }, { ...datos, motivo: "corto" }, "nada"]) {
    assert.equal((await contacto(solicitud(cuerpo))).status, 400);
  }
  assert.equal(espia.mock.callCount(), 0);
});

test("el voto responde 204 aunque n8n falle", async (t) => {
  const espia = preparar(t, async () => new Response("caído", { status: 500 }));
  const res = await voto(solicitud(calificacion));

  assert.equal(res.status, 204);
  const [url, opciones] = espia.mock.calls[0].arguments as unknown as [string, RequestInit];
  assert.equal(url, URL_VOTO);
  assert.deepEqual(JSON.parse(opciones.body as string), calificacion);
});

test("el voto valida la entrada y limita a 30 por hora", async (t) => {
  preparar(t, async () => Response.json({ ok: true }));
  for (const cuerpo of [{ ...calificacion, rating: 0 }, { ...calificacion, rating: "1" }, { messageId: "abc", rating: 1 }]) {
    assert.equal((await voto(solicitud(cuerpo))).status, 400);
  }
  let ultimo = 0;
  for (let i = 0; i < 31; i++) {
    ultimo = (await voto(solicitud(calificacion, { "x-forwarded-for": "192.0.2.70" }))).status;
  }
  assert.equal(ultimo, 429);
});
