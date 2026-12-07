import { useEffect, useRef } from 'react'
import { pop } from '../lib/movimiento.js'

// Algo chico que entra con un "pop" al montarse (tilde, burbuja del chat, "Agregado ✓").
// desde: escala inicial; delay y duracion en segundos. El origen del crecimiento va en className (origin-*).
export default function Pop({ as: Etiqueta = 'span', desde = 0.4, delay = 0, duracion = 0.3, children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const animacion = pop(ref.current, { desde, delay, duracion })
    return () => animacion.stop()
  }, [desde, delay, duracion])

  return (
    <Etiqueta ref={ref} style={{ opacity: 0 }} {...props}>
      {children}
    </Etiqueta>
  )
}
