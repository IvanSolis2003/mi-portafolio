import { CONTACTO } from "@/constants/contacto";
import { useTextos } from "@/lib/chatbot/i18n";
import { BOTON_SECUNDARIO, BOTON_WHATSAPP } from "./estilos";

export default function BotonesContacto() {
  const textos = useTextos();

  return (
    <>
      <a href={CONTACTO.whatsapp} target="_blank" rel="noopener noreferrer" className={BOTON_WHATSAPP}>
        {textos.whatsapp}
      </a>
      <a href={`mailto:${CONTACTO.email}`} className={BOTON_SECUNDARIO}>
        {textos.email}
      </a>
    </>
  );
}
