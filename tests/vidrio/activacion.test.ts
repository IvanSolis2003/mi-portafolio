import assert from "node:assert/strict";
import test from "node:test";
import { SCRIPT_ACTIVACION } from "@/lib/vidrio/activacion";

function ejecutar({ ruta = "/", hash = "", reducido = false, listo = false, visto = false, busqueda = "", almacenamientoDisponible = true }) {
  const atributos = new Set<string>();
  const pendientes: (() => void)[] = [];
  const ventana = {
    __vidrioListo: listo,
    __vidrioPendiente: false,
    sessionStorage: {
      getItem: () => {
        if (!almacenamientoDisponible) throw new Error("Almacenamiento no disponible");
        return visto ? "1" : null;
      },
    },
  };
  const raiz = {
    setAttribute: (nombre: string) => atributos.add(nombre),
    removeAttribute: (nombre: string) => atributos.delete(nombre),
  };
  new Function("location", "matchMedia", "document", "window", "setTimeout", SCRIPT_ACTIVACION)(
    { pathname: ruta, hash, search: busqueda },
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

test("lo muestra una vez por sesión y permite volver a reproducirlo", () => {
  assert.equal(ejecutar({ visto: true }).activo(), false);
  assert.equal(ejecutar({ visto: true, busqueda: "?bienvenida=1" }).activo(), true);
  assert.equal(ejecutar({ visto: true, busqueda: "?bienvenida=1", reducido: true }).activo(), false);
  assert.equal(ejecutar({ almacenamientoDisponible: false }).activo(), true);
});

test("lo retira si el vidrio nunca llega a cargar", () => {
  const fallo = ejecutar({ listo: false });
  fallo.vencer();
  assert.equal(fallo.activo(), false);

  const correcto = ejecutar({ listo: true });
  correcto.vencer();
  assert.equal(correcto.activo(), true);
});
