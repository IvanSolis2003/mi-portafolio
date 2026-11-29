import { separarBloques } from "@/lib/chatbot/texto";
import TextoSeguro from "./TextoSeguro";

export default function MensajeContenido({ texto }: { texto: string }) {
  return (
    <div className="space-y-2 [overflow-wrap:anywhere]">
      {separarBloques(texto).map((bloque, indice) =>
        bloque.tipo === "lista" ? (
          <ul key={indice} className="list-disc space-y-1 pl-5 marker:text-cyan-700 dark:marker:text-cyan-300">
            {bloque.elementos.map((elemento, posicion) => (
              <li key={posicion}>
                <TextoSeguro texto={elemento} />
              </li>
            ))}
          </ul>
        ) : (
          <p key={indice} className="whitespace-pre-wrap">
            <TextoSeguro texto={bloque.texto} />
          </p>
        )
      )}
    </div>
  );
}
