import assert from "node:assert/strict";
import test from "node:test";
import { SCRIPT_ACTIVACION } from "@/lib/vidrio/activacion";

function ejecutar({ ruta = "/", hash = "", reducido = false, listo = false }) {
  const atributos = new Set<string>();
  const pendientes: (() => void)[] = [];
  const ventana: { __vidrioListo: boolean; __vidrioPendiente?: boolean } = { __vidrioListo: listo };
  const raiz = {
    setAttribute: (nombre: string) => atributos.add(nombre),
    removeAttribute: (nombre: string) => atributos.delete(nombre),
  };
  new Function("location", "matchMedia", "document", "window", "setTimeout", SCRIPT_ACTIVACION)(
    { pathname: ruta, hash },
    () => ({ matches: reducido }),
    { documentElement: raiz },
    ventana,
    (accion: () => void) => pendientes.push(accion)
  );
  return {
    activo: () => atributos.has("data-vidrio") && ventana.__vidrioPendiente === true,
    vencer: () => pendientes.forEach((accion) => accion()),
  };
}

test("muestra el vidrio al abrir el inicio", () => {
  assert.equal(ejecutar({}).activo(), true);
});

test("lo omite fuera del inicio, con enlaces directos y con movimiento reducido", () => {
  assert.equal(ejecutar({ ruta: "/proyectos" }).activo(), false);
  assert.equal(ejecutar({ hash: "#contacto" }).activo(), false);
  assert.equal(ejecutar({ reducido: true }).activo(), false);
});

test("lo retira si el vidrio nunca llega a cargar", () => {
  const fallo = ejecutar({ listo: false });
  fallo.vencer();
  assert.equal(fallo.activo(), false);

  const correcto = ejecutar({ listo: true });
  correcto.vencer();
  assert.equal(correcto.activo(), true);
});
