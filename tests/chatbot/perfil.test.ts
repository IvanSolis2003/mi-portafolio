import assert from "node:assert/strict";
import test from "node:test";
import { PROJECTS } from "@/constants/projects";
import { buildPerfil } from "@/lib/chatbot/perfil";

test("arma el perfil con el sitio, LinkedIn y la información adicional", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ contributions: [{ count: 1000 }, { count: 234 }] }));
  const perfil = await buildPerfil(new Date("2026-11-29T00:00:00Z"));

  assert.ok(perfil.startsWith("Perfil de Iván Solís Manqueo — actualizado 2026-11-29"));
  for (const esperado of ["Hazlo Ágil", "Reifschneider", "Contribuciones en GitHub en el último año: 1234"]) {
    assert.ok(perfil.includes(esperado), esperado);
  }
  for (const proyecto of PROJECTS) assert.ok(perfil.includes(proyecto.title), proyecto.title);
  assert.ok(!perfil.includes("#contacto") && !perfil.includes("Mejor forma de contacto"));
  assert.equal(perfil.match(/^slug: /gm)?.length, PROJECTS.length);
  for (const proyecto of PROJECTS) assert.ok(perfil.includes(`slug: ${proyecto.slug}
`), proyecto.slug);
  assert.ok(!perfil.includes("TODO"));
  assert.ok(perfil.indexOf("## Portafolio") < perfil.indexOf("# LinkedIn de"));
  assert.ok(perfil.indexOf("# LinkedIn de") < perfil.indexOf("# Información adicional"));
  assert.ok(perfil.length > 8000 && perfil.length < 25000, `largo ${perfil.length}`);
});

test("explica cómo está construido el asistente y la experiencia con n8n", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ contributions: [] }));
  const perfil = await buildPerfil();

  for (const titulo of ["# Cómo está construido este asistente", "# Experiencia de Iván con n8n", "# Más sobre Iván"]) {
    assert.ok(perfil.includes(titulo), titulo);
  }
  assert.ok(perfil.includes("gemini-3.5-flash-lite"));
});

test("no publica secretos, direcciones internas ni datos de clientes", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ contributions: [] }));
  const perfil = await buildPerfil();

  for (const prohibido of ["/webhook/", "n8n.iasmtech.com", "X-Chat-Secret", "La Victoria", "Kyocera", "+56 9"]) {
    assert.ok(!perfil.includes(prohibido), prohibido);
  }
  assert.ok(!/\b\d{1,3}(\.\d{1,3}){3}\b/.test(perfil));
});

test("no publica las credenciales de prueba", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ contributions: [] }));
  const perfil = await buildPerfil();

  for (const proyecto of PROJECTS) {
    if (proyecto.testCredentials) assert.ok(!perfil.includes(proyecto.testCredentials.password), proyecto.title);
  }
});

test("omite las contribuciones si GitHub no responde", async (t) => {
  t.mock.method(console, "error", () => {});
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("sin red");
  });
  const perfil = await buildPerfil();

  assert.ok(!perfil.includes("Contribuciones en GitHub"));
  assert.ok(perfil.includes("Hazlo Ágil"));
});
