"use client";

import { CONTACTO } from "@/constants/contacto";
import { PROJECTS } from "@/constants/projects";
import { useTextos } from "@/lib/chatbot/i18n";
import type { Mensaje, Voto } from "@/lib/chatbot/sesion";
import AccionesMensaje from "./AccionesMensaje";
import BotonesContacto from "./BotonesContacto";
import { BOTON_PRINCIPAL, BURBUJA, SUGERENCIA } from "./estilos";
import MensajeContenido from "./MensajeContenido";
import TarjetaProyectoChat from "./TarjetaProyectoChat";
import { useEscritura } from "./useEscritura";

interface Props {
  mensaje: Mensaje;
  indice?: number;
  animar?: boolean;
  esUltimo?: boolean;
  voto?: Voto;
  onVotar?: (messageId: string, rating: Voto) => void;
  onTerminarEscritura?: () => void;
  onSugerencia?: (pregunta: string) => void;
  onVerProyecto?: () => void;
}

export default function MensajeAsistente({
  mensaje,
  indice,
  animar = false,
  esUltimo = false,
  voto,
  onVotar = () => {},
  onTerminarEscritura = () => {},
  onSugerencia = () => {},
  onVerProyecto = () => {},
}: Props) {
  const textos = useTextos();
  const completo = mensaje.error ? textos.errores[mensaje.error] : mensaje.texto;
  const visible = useEscritura(completo, animar, onTerminarEscritura);
  const proyectos = PROJECTS.filter((proyecto) => mensaje.proyectos?.includes(proyecto.slug));
  const ofreceContacto = mensaje.accion === "contact" || Boolean(mensaje.error);
  const sugerencias = esUltimo ? (mensaje.sugerencias ?? []) : [];
  const { messageId } = mensaje;

  return (
    <div data-indice={indice} className="group mr-6 flex flex-col gap-2.5">
      <div
        onClick={animar ? onTerminarEscritura : undefined}
        className={`${BURBUJA} self-start rounded-r-[14px] border-l-[3px] ${
          mensaje.error
            ? "border-amber-600 bg-amber-50 text-amber-900 dark:bg-amber-500/10 dark:text-amber-200"
            : "border-cyan-600 bg-slate-100 dark:border-cyan-400 dark:bg-white/[0.07]"
        }`}
      >
        <span className="sr-only">{textos.prefijoAsistente}</span>
        {animar && <span className="sr-only">{completo}</span>}
        <div aria-hidden={animar || undefined}>
          <MensajeContenido texto={visible} />
        </div>
      </div>

      {!animar && (
        <>
          {messageId && (
            <AccionesMensaje texto={completo} voto={voto} onVotar={(rating) => onVotar(messageId, rating)} />
          )}
          {proyectos.map((proyecto) => (
            <div key={proyecto.slug} className="chat-mensaje">
              <TarjetaProyectoChat proyecto={proyecto} onVer={onVerProyecto} />
            </div>
          ))}
          {ofreceContacto && (
            <div className="chat-mensaje flex flex-wrap gap-2.5">
              <BotonesContacto />
            </div>
          )}
          {mensaje.accion === "cv" && (
            <div className="chat-mensaje flex">
              <a href={CONTACTO.cv} download className={BOTON_PRINCIPAL}>
                {textos.descargarCv}
              </a>
            </div>
          )}
          {sugerencias.length > 0 && (
            <div role="group" aria-label={textos.preguntasSugeridas} className="chat-mensaje flex flex-wrap gap-2">
              {sugerencias.map((sugerencia) => (
                <button
                  key={sugerencia}
                  type="button"
                  onClick={() => onSugerencia(sugerencia)}
                  className={`${SUGERENCIA} min-h-11 px-3 py-1.5 text-xs sm:min-h-10`}
                >
                  {sugerencia}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
