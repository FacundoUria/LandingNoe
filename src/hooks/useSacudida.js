import { useEffect } from 'react'
import { animate } from 'motion/mini'
import { menosMovimiento } from '../lib/movimiento.js'

const SACUDIDA = ['translateX(0)', 'translateX(-6px)', 'translateX(5px)', 'translateX(-4px)', 'translateX(2px)', 'translateX(0)']

/**
 * Sacude el elemento (error al enviar) cada vez que cambia `clave` (un contador de intentos; 0 = nada).
 * Con movimiento reducido no se mueve: el aviso en rojo alcanza.
 */
export function useSacudida(ref, clave) {
  useEffect(() => {
    const el = ref.current
    if (!clave || !el || menosMovimiento()) return
    const animacion = animate(el, { transform: SACUDIDA }, { duration: 0.4, ease: 'easeInOut' })
    return () => animacion.stop()
  }, [ref, clave])
}
