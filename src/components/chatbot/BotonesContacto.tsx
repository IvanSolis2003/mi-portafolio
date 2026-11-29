import { CONTACTO } from "@/constants/contacto";
import { useTextos } from "@/lib/chatbot/i18n";
import { BOTON_PRINCIPAL, BOTON_SECUNDARIO, BOTON_WHATSAPP } from "./estilos";

export default function BotonesContacto({ enviado, onDejarDatos }: { enviado?: boolean; onDejarDatos?: () => void }) {
  const textos = useTextos();

  return (
    <>
      {onDejarDatos &&
        (enviado ? (
          <p className="flex min-h-11 items-center text-xs font-bold text-emerald-800 dark:text-emerald-300 sm:min-h-10">
            {textos.datosEnviados}
          </p>
        ) : (
          <button type="button" onClick={onDejarDatos} className={BOTON_PRINCIPAL}>
            {textos.dejarDatos}
          </button>
        ))}
      <a href={CONTACTO.whatsapp} target="_blank" rel="noopener noreferrer" className={BOTON_WHATSAPP}>
        {textos.whatsapp}
      </a>
      <a href={`mailto:${CONTACTO.email}`} className={BOTON_SECUNDARIO}>
        {textos.email}
      </a>
    </>
  );
}
