import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import MensajeContenido from "@/components/chatbot/MensajeContenido";
import { contarPalabras, primerasPalabras, separarBloques, sinMarcas } from "@/lib/chatbot/texto";

function pintar(texto: string): string {
  return renderToStaticMarkup(createElement(MensajeContenido, { texto }));
}

test("convierte las viñetas en una lista real", () => {
  const html = pintar("Trabaja con:\n- TypeScript\n• Node.js\n\n- AWS");

  assert.equal(html.match(/<ul/g)?.length, 1);
  assert.equal(html.match(/<li>/g)?.length, 3);
  assert.ok(!html.includes("- TypeScript"));
});

test("separa párrafos por líneas en blanco", () => {
  assert.deepEqual(separarBloques("Uno\nsigue\n\nDos"), [
    { tipo: "parrafo", texto: "Uno\nsigue" },
    { tipo: "parrafo", texto: "Dos" },
  ]);
});

test("no confunde una negrita al inicio con una viñeta", () => {
  const html = pintar("**IAsocial** usa n8n");

  assert.ok(html.includes("<strong>IAsocial</strong>"));
  assert.ok(!html.includes("<ul"));
});

test("muestra una URL suelta como enlace corto y seguro", () => {
  const html = pintar("Mira https://iasocial.iasmtech.com/demo/muy/larga?x=1.");

  assert.ok(html.includes('href="https://iasocial.iasmtech.com/demo/muy/larga?x=1"'));
  assert.ok(html.includes(">iasocial.iasmtech.com ↗</a>."));
  assert.ok(html.includes('target="_blank"') && html.includes('rel="noopener noreferrer"'));
});

test("muestra el HTML como texto sin ejecutarlo", () => {
  const html = pintar('<script>alert("x")</script>\n- <img src=x onerror=alert(1)>');

  assert.ok(!html.includes("<script") && !html.includes("<img"));
  assert.ok(html.includes("&lt;script&gt;"));
});

test("escribe palabra por palabra sin dejar marcas abiertas", () => {
  const texto = "Usa **Next.js y n8n** así:\n- uno\n- dos";

  assert.equal(contarPalabras(texto), 7);
  assert.equal(primerasPalabras(texto, 2), "Usa **Next.js**");
  assert.equal(primerasPalabras(texto, 6), "Usa **Next.js y n8n** así:\n- uno");
  assert.equal(primerasPalabras(texto, 99), texto);
  assert.equal(sinMarcas(texto), "Usa Next.js y n8n así:\n- uno\n- dos");
});
