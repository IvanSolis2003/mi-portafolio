import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const FUENTES = new URL("../src/", import.meta.url);

registerHooks({
  resolve(especificador, contexto, siguiente) {
    const esAlias = especificador.startsWith("@/");
    const esRelativo = especificador.startsWith(".") && contexto.parentURL?.endsWith(".ts");
    if (esAlias || esRelativo) {
      const base = esAlias ? new URL(especificador.slice(2), FUENTES) : new URL(especificador, contexto.parentURL);
      const candidato = pathToFileURL(`${fileURLToPath(base)}.ts`);
      if (existsSync(candidato)) return { url: candidato.href, shortCircuit: true };
    }
    return siguiente(especificador, contexto);
  },
  load(url, contexto, siguiente) {
    if (url.startsWith("file:") && url.endsWith(".ts")) {
      const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
      });
      return { format: "module", source: outputText, shortCircuit: true };
    }
    return siguiente(url, contexto);
  },
});
