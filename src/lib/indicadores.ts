export interface IndicadorChile {
  codigo: string;
  etiqueta: string;
  valor: string;
  vigencia: string;
}

export interface DatosIndicadores {
  indicadores: IndicadorChile[];
  vigencia: string;
}

const ETIQUETAS: Record<string, string> = {
  uf: "UF",
  dolar: "Dólar",
  euro: "Euro",
  utm: "UTM",
  ipc: "IPC",
};

const TIEMPO_MAXIMO_MS = 8000;
const REVALIDAR_SEGUNDOS = 3600;

const formatoPesos = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 2 });
const formatoPesosConDecimales = new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatoPorcentaje = new Intl.NumberFormat("es-CL", { maximumFractionDigits: 2 });

function formatearValor(codigo: string, valor: number): string {
  if (codigo === "ipc") return `${formatoPorcentaje.format(valor)} %`;
  return (codigo === "utm" ? formatoPesos : formatoPesosConDecimales).format(valor);
}

export function normalizarIndicadores(datos: unknown): DatosIndicadores | null {
  const lista = (datos as { indicadores?: unknown } | null)?.indicadores;
  if (!Array.isArray(lista)) return null;

  const indicadores: IndicadorChile[] = [];
  for (const codigo of Object.keys(ETIQUETAS)) {
    const item = lista.find((candidato) => candidato?.indicador === codigo);
    const valor = Number(item?.valor);
    if (!item || !Number.isFinite(valor) || typeof item.fecha_vigencia !== "string") continue;
    indicadores.push({ codigo, etiqueta: ETIQUETAS[codigo], valor: formatearValor(codigo, valor), vigencia: item.fecha_vigencia });
  }
  if (indicadores.length === 0) return null;

  const vigencia = indicadores.map((indicador) => indicador.vigencia).sort().at(-1) ?? "";
  return { indicadores, vigencia };
}

export async function obtenerIndicadores(): Promise<DatosIndicadores | null> {
  const url = process.env.N8N_INDICADORES_WEBHOOK_URL;
  const secreto = process.env.N8N_CHAT_SECRET;
  if (!url || !secreto) {
    console.error("Indicadores: faltan la URL del webhook o N8N_CHAT_SECRET");
    return null;
  }
  try {
    const respuesta = await fetch(url, {
      headers: { "X-Chat-Secret": secreto },
      signal: AbortSignal.timeout(TIEMPO_MAXIMO_MS),
      next: { revalidate: REVALIDAR_SEGUNDOS },
    });
    if (!respuesta.ok) {
      console.error(`Indicadores: n8n respondió con estado ${respuesta.status}`);
      return null;
    }
    return normalizarIndicadores(await respuesta.json().catch(() => null));
  } catch (error) {
    console.error("Indicadores: no se pudo contactar a n8n:", error instanceof Error ? error.name : "error desconocido");
    return null;
  }
}
