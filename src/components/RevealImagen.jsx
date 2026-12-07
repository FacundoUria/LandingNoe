import { useEffect, useRef } from 'react'
import { animate } from 'motion/mini'
import { inView } from 'motion'
import { EASE, menosMovimiento } from '../lib/movimiento.js'

// Foto (o tarjeta con foto) que se descubre con una cortina de color: la cortina se recoge hacia abajo
// (descubre de arriba hacia abajo) mientras la primera imagen de adentro se asienta (1,15 → 1). Espera a que
// esa imagen cargue (o falle) para no descubrir un hueco. Con movimiento reducido la cortina solo se funde.
// El elemento recorta lo que sobra (overflow-hidden): el redondeo va en className.
export default function RevealImagen({ as: Etiqueta = 'div', color, amount = 0.3, className = '', children, ...props }) {
  const ref = useRef(null)
  const cortinaRef = useRef(null)

  useEffect(() => {
    const el = ref.current
    const cortina = cortinaRef.current
    const img = el.querySelector('img')
    let animaciones = []
    let vigente = true

    const abrir = () => {
      if (!vigente) return
      if (menosMovimiento()) {
        animaciones = [animate(cortina, { opacity: [1, 0] }, { duration: 0.5, ease: 'easeOut' })]
        return
      }
      animaciones = [animate(cortina, { transform: ['scaleY(1)', 'scaleY(0)'] }, { duration: 0.9, ease: EASE })]
      if (img) animaciones.push(animate(img, { transform: ['scale(1.15)', 'none'] }, { duration: 1.2, ease: EASE }))
    }

    const dejarDeMirar = inView(
      el,
      () => {
        dejarDeMirar()
        if (!img || img.complete) abrir()
        else {
          img.addEventListener('load', abrir, { once: true })
          img.addEventListener('error', abrir, { once: true })
        }
      },
      { amount },
    )

    return () => {
      vigente = false
      dejarDeMirar()
      img?.removeEventListener('load', abrir)
      img?.removeEventListener('error', abrir)
      animaciones.forEach((animacion) => animacion.stop())
    }
  }, [amount])

  return (
    <Etiqueta ref={ref} className={`relative overflow-hidden ${className}`} {...props}>
      {children}
      <span ref={cortinaRef} aria-hidden="true" className="absolute inset-0 z-10 origin-bottom" style={{ backgroundColor: color }} />
    </Etiqueta>
  )
}
