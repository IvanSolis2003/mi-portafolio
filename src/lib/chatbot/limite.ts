export interface Regla {
  maximo: number;
  ventanaMs: number;
}

export const REGLAS_CHAT: Regla[] = [
  { maximo: 3, ventanaMs: 10_000 },
  { maximo: 20, ventanaMs: 3_600_000 },
];

export const REGLAS_CONTACTO: Regla[] = [{ maximo: 3, ventanaMs: 3_600_000 }];

export const REGLAS_VOTO: Regla[] = [{ maximo: 30, ventanaMs: 3_600_000 }];

const CLAVES_ANTES_DE_LIMPIAR = 500;

export function crearLimitador(reglas: Regla[]) {
  const registros = new Map<string, number[]>();
  const ventanaMayor = Math.max(...reglas.map((regla) => regla.ventanaMs));

  function limpiar(ahora: number) {
    for (const [clave, marcas] of registros) {
      if (marcas.every((marca) => ahora - marca >= ventanaMayor)) registros.delete(clave);
    }
  }

  return function permitir(clave: string, ahora: number = Date.now()): boolean {
    if (registros.size >= CLAVES_ANTES_DE_LIMPIAR) limpiar(ahora);
    const marcas = (registros.get(clave) ?? []).filter((marca) => ahora - marca < ventanaMayor);
    const excedido = reglas.some(
      (regla) => marcas.filter((marca) => ahora - marca < regla.ventanaMs).length >= regla.maximo
    );
    if (!excedido) marcas.push(ahora);
    registros.set(clave, marcas);
    return !excedido;
  };
}
