import assert from "node:assert/strict";
import test from "node:test";
import { Segmento, segmentar } from "@/lib/chatbot/texto";

function enlaces(segmentos: Segmento[]): string[] {
  return segmentos.flatMap((segmento) => {
    if (segmento.tipo === "enlace") return [segmento.href];
    return segmento.tipo === "negrita" ? enlaces(segmento.hijos) : [];
  });
}

test("enlaza solo URLs https y correos", () => {
  const texto = "Ver https://dev.iasmtech.com/proyectos/iasocial. Correo: ivan.solis20.m@gmail.com.";
  assert.deepEqual(enlaces(segmentar(texto)), [
    "https://dev.iasmtech.com/proyectos/iasocial",
    "mailto:ivan.solis20.m@gmail.com",
  ]);
});

test("no enlaza esquemas peligrosos ni http", () => {
  const texto = "javascript:alert(1) data:text/html,x http://inseguro.test www.sitio.cl";
  assert.deepEqual(enlaces(segmentar(texto)), []);
});

test("deja el HTML como texto plano", () => {
  const texto = '<img src=x onerror="alert(1)">';
  assert.deepEqual(segmentar(texto), [{ tipo: "texto", valor: texto }]);
});

test("convierte negritas y enlaces dentro de ellas", () => {
  const segmentos = segmentar("Usa **TypeScript** y **https://iasmtech.com**");
  assert.equal(segmentos.filter((segmento) => segmento.tipo === "negrita").length, 2);
  assert.deepEqual(enlaces(segmentos), ["https://iasmtech.com"]);
});
