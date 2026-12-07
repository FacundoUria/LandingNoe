import { m } from 'motion/react'
import { DURACION, EASE, VIEWPORT } from '../lib/movimiento.js'

// Envuelve un bloque para que aparezca al entrar en pantalla (una sola vez): fundido + subida de 20 px.
// delay en ms, para escalonar. Con movimiento reducido queda solo el fundido (MotionConfig de App).
export default function Reveal({ as = 'div', delay = 0, y = 20, children, ...props }) {
  const Etiqueta = m[as]

  return (
    <Etiqueta
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURACION, delay: delay / 1000, ease: EASE }}
      {...props}
    >
      {children}
    </Etiqueta>
  )
}
