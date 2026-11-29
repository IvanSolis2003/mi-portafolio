import assert from "node:assert/strict";
import test from "node:test";
import { crearLimitador, REGLAS_CHAT } from "@/lib/chatbot/limite";

test("bloquea el cuarto mensaje dentro de 10 segundos", () => {
  const permitir = crearLimitador(REGLAS_CHAT);
  assert.equal(permitir("ip", 0), true);
  assert.equal(permitir("ip", 1000), true);
  assert.equal(permitir("ip", 2000), true);
  assert.equal(permitir("ip", 3000), false);
  assert.equal(permitir("ip", 10_000), true);
});

test("bloquea el mensaje 21 dentro de una hora", () => {
  const permitir = crearLimitador(REGLAS_CHAT);
  for (let i = 0; i < 20; i++) assert.equal(permitir("ip", i * 11_000), true, `mensaje ${i + 1}`);
  assert.equal(permitir("ip", 20 * 11_000), false);
  assert.equal(permitir("ip", 3_600_000), true);
});

test("los rechazados no alargan el bloqueo", () => {
  const permitir = crearLimitador(REGLAS_CHAT);
  for (const marca of [0, 1, 2]) permitir("ip", marca);
  for (let marca = 3; marca < 9000; marca += 500) assert.equal(permitir("ip", marca), false);
  assert.equal(permitir("ip", 10_003), true);
});

test("cada IP tiene su propio contador", () => {
  const permitir = crearLimitador(REGLAS_CHAT);
  for (const marca of [0, 1, 2]) permitir("a", marca);
  assert.equal(permitir("a", 3), false);
  assert.equal(permitir("b", 3), true);
});
