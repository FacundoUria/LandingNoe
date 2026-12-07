import { useEffect } from 'react'
import { animate } from 'motion/mini'

const SACUDIDA = ['translateX(0)', 'translateX(-6px)', 'translateX(5px)', 'translateX(-4px)', 'translateX(2px)', 'translateX(0)']

/**
 * Sacude el elemento (error al enviar) cada vez que cambia `clave` (un contador de intentos; 0 = nada).
 * Imperativa con motion/mini (WAAPI): no depende de que hayan bajado las funciones de motion, así que anda
 * aunque se envíe apenas carga la página. Con movimiento reducido no se mueve: el aviso en rojo alcanza.
 */
export function useSacudida(ref, clave) {
  useEffect(() => {
    const el = ref.current
    if (!clave || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const animacion = animate(el, { transform: SACUDIDA }, { duration: 0.4, ease: 'easeInOut' })
    return () => animacion.stop()
  }, [ref, clave])
}
