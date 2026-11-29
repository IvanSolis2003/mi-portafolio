export default function TextoConNegritas({ texto, className }: { texto: string; className?: string }) {
  return (
    <>
      {texto.split(/\*\*(.+?)\*\*/g).map((parte, indice) =>
        indice % 2 === 1 ? (
          <strong key={indice} className={className}>
            {parte}
          </strong>
        ) : (
          parte
        )
      )}
    </>
  );
}
