"use client";

import { useEffect, useState } from "react";
import { obtenerTotalContribuciones } from "./githubTotal";

const cache = new Map<string, Promise<number>>();

function cargarTotal(username: string): Promise<number> {
  let promesa = cache.get(username);
  if (!promesa) {
    promesa = obtenerTotalContribuciones(username)
      .catch((error) => {
        cache.delete(username);
        throw error;
      });
    cache.set(username, promesa);
  }
  return promesa;
}

export function useContribucionesUltimoAno(username: string, habilitado = true): number | null {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    if (!habilitado) return;
    let activo = true;
    cargarTotal(username)
      .then((n) => {
        if (activo) setTotal(n);
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, [username, habilitado]);

  return total;
}
