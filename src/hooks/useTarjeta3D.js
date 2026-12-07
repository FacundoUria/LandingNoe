import { useEffect } from 'react'
import { menosMovimiento } from '../lib/movimiento.js'

const GRADOS_MAX = 6

/**
 * Tarjeta que se inclina hacia el mouse (como mucho 6°) y deja un brillo donde está el puntero
 * (variables --brillo-x / --brillo-y, las usa la capa de brillo de la tarjeta). Solo con mouse y sin
 * movimiento reducido. Escribe el estilo directo (un frame por movimiento, sin re-render); la suavidad la
 * da la transición de transform de la tarjeta. Usa `transform` y no choca con el `translate` del hover.
 */
export function useTarjeta3D(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || menosMovimiento()) return
    let frame = 0

    function mover(event) {
      const r = el.getBoundingClientRect()
      const x = (event.clientX - r.left) / r.width
      const y = (event.clientY - r.top) / r.height
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 2 * GRADOS_MAX).toFixed(2)}deg) rotateY(${((x - 0.5) * 2 * GRADOS_MAX).toFixed(2)}deg)`
        el.style.setProperty('--brillo-x', `${(x * 100).toFixed(1)}%`)
        el.style.setProperty('--brillo-y', `${(y * 100).toFixed(1)}%`)
      })
    }
    function soltar() {
      cancelAnimationFrame(frame)
      el.style.transform = ''
    }

    el.addEventListener('pointermove', mover)
    el.addEventListener('pointerleave', soltar)
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointermove', mover)
      el.removeEventListener('pointerleave', soltar)
      el.style.transform = ''
    }
  }, [ref])
}
