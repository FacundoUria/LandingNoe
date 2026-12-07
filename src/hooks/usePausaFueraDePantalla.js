import { useEffect, useState } from 'react'

/**
 * Frena las animaciones CSS en loop de una sección mientras está fuera de pantalla: le pone `data-pausa` e
 * index.css pausa toda animación adentro (animation-play-state). Se ven igual, pero no trabajan cuando nadie
 * las mira. Devuelve si la sección está (cerca de estar) en pantalla, por si también hay que frenar algo de JS.
 */
export function usePausaFueraDePantalla(ref, { margen = '100px' } = {}) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) delete el.dataset.pausa
        else el.dataset.pausa = ''
        setVisible(entry.isIntersecting)
      },
      { rootMargin: `${margen} 0px` },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      delete el.dataset.pausa
    }
  }, [ref, margen])

  return visible
}

/** Con la pestaña oculta, todas las animaciones CSS quedan en pausa (data-pausa en <html>). */
export function pausarConPestanaOculta() {
  const html = document.documentElement
  const sincronizar = () => {
    if (document.hidden) html.dataset.pausa = ''
    else delete html.dataset.pausa
  }
  document.addEventListener('visibilitychange', sincronizar)
  sincronizar()
}
