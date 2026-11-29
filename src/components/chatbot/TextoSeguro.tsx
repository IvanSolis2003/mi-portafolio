import { Segmento, segmentar } from "@/lib/chatbot/texto";

function Fragmento({ segmento }: { segmento: Segmento }) {
  if (segmento.tipo === "negrita") {
    return (
      <strong>
        {segmento.hijos.map((hijo, indice) => (
          <Fragmento key={indice} segmento={hijo} />
        ))}
      </strong>
    );
  }
  if (segmento.tipo === "enlace") {
    return (
      <a
        href={segmento.href}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all font-semibold text-blue-700 underline dark:text-blue-300"
      >
        {segmento.valor}
      </a>
    );
  }
  return <>{segmento.valor}</>;
}

export default function TextoSeguro({ texto }: { texto: string }) {
  return (
    <>
      {segmentar(texto).map((segmento, indice) => (
        <Fragmento key={indice} segmento={segmento} />
      ))}
    </>
  );
}
