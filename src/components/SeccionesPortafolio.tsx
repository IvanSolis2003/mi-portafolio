import { Children, type ReactNode } from "react";

export default function SeccionesPortafolio({ children }: { children: ReactNode }) {
  return (
    <div className="py-10">
      {Children.map(children, (seccion) => seccion && (
        <div className="franja-portafolio py-16 first:pt-10 last:pb-10">
          <div className="max-w-6xl mx-auto px-8">{seccion}</div>
        </div>
      ))}
    </div>
  );
}
