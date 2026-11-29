import assert from "node:assert/strict";
import test from "node:test";
import { TEXTOS, idiomaDe } from "@/lib/chatbot/i18n";

function claves(objeto: object, prefijo = ""): string[] {
  return Object.entries(objeto).flatMap(([clave, valor]) =>
    valor && typeof valor === "object" ? claves(valor, `${prefijo}${clave}.`) : [`${prefijo}${clave}`]
  );
}

test("elige inglés solo para navegadores en inglés", () => {
  assert.deepEqual(["en", "en-US", "EN-gb"].map(idiomaDe), ["en", "en", "en"]);
  assert.deepEqual(["es-CL", "pt-BR", "", undefined].map(idiomaDe), ["es", "es", "es", "es"]);
});

test("los dos idiomas tienen los mismos textos y ninguno vacío", () => {
  assert.deepEqual(claves(TEXTOS.en), claves(TEXTOS.es));
  for (const textos of Object.values(TEXTOS)) {
    assert.equal(textos.preguntasIniciales.length, 4);
    assert.ok(claves(textos).length > 40);
    assert.ok(textos.contactoListo("a@b.cl").includes("a@b.cl"));
  }
});

test("usa los mensajes de error pedidos", () => {
  assert.equal(TEXTOS.es.errores.noDisponible, "El asistente no está disponible ahora.");
  assert.equal(TEXTOS.en.errores.limite, "Too many messages. Please try again in a few minutes.");
});
