import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const FUENTES = new URL("../src/", import.meta.url);
const EXTENSIONES = [".ts", ".tsx"];
const esFuente = (url) => EXTENSIONES.some((extension) => url.endsWith(extension));

registerHooks({
  resolve(especificador, contexto, siguiente) {
    const esAlias = especificador.startsWith("@/");
    const esRelativo = especificador.startsWith(".") && esFuente(contexto.parentURL ?? "");
    if (esAlias || esRelativo) {
      const base = esAlias ? new URL(especificador.slice(2), FUENTES) : new URL(especificador, contexto.parentURL);
      for (const extension of EXTENSIONES) {
        const candidato = pathToFileURL(`${fileURLToPath(base)}${extension}`);
        if (existsSync(candidato)) return { url: candidato.href, shortCircuit: true };
      }
    }
    return siguiente(especificador, contexto);
  },
  load(url, contexto, siguiente) {
    if (url.startsWith("file:") && esFuente(url)) {
      const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
        fileName: fileURLToPath(url),
      });
      return { format: "module", source: outputText, shortCircuit: true };
    }
    return siguiente(url, contexto);
  },
});
