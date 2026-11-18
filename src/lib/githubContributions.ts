"use client";

import { useEffect, useState } from "react";

const API = "https://github-contributions-api.jogruber.de/v4/";

interface Respuesta {
  contributions: { count: number }[];
}

const cache = new Map<string, Promise<number>>();

function cargarTotal(username: string): Promise<number> {
  let promesa = cache.get(username);
  if (!promesa) {
    promesa = fetch(`${API}${username}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error("No se pudo cargar la actividad de GitHub");
        return res.json() as Promise<Respuesta>;
      })
      .then((data) => data.contributions.reduce((total, dia) => total + dia.count, 0))
      .catch((error) => {
        cache.delete(username);
        throw error;
      });
    cache.set(username, promesa);
  }
  return promesa;
}

export function useContribucionesUltimoAno(username: string): number | null {
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    let activo = true;
    cargarTotal(username)
      .then((n) => {
        if (activo) setTotal(n);
      })
      .catch(() => {});
    return () => {
      activo = false;
    };
  }, [username]);

  return total;
}
