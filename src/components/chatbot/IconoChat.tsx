const TRAZOS = {
  reiniciar: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5",
  cerrar: "M6 6l12 12M18 6L6 18",
  flecha: "M5 12h14M13 6l6 6-6 6",
};

export default function IconoChat({ nombre, className = "h-5 w-5" }: { nombre: keyof typeof TRAZOS; className?: string }) {
  return (
    <svg
      className={`flex-shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={TRAZOS[nombre]} />
    </svg>
  );
}
