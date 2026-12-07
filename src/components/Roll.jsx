// Etiqueta de un CTA que "rueda" al pasar el mouse por su botón (utilidad .roll de index.css).
// La copia es solo visual: los lectores de pantalla leen el texto una vez.
export default function Roll({ children, className = '' }) {
  return (
    <span className={`roll ${className}`}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}
