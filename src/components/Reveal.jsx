import { useEffect, useRef } from 'react'
import { inView } from 'motion'
import { antesDeAparecer, aparecer, MARGEN_APARICION } from '../lib/movimiento.js'

// Bloque que aparece (sube `y` px y se funde) la primera vez que llega a la pantalla. delay en ms.
// Se renderiza ya oculto (estilo inicial) y motion lo lleva a su lugar; al terminar queda el estilo final.
export default function Reveal({ as: Etiqueta = 'div', delay = 0, y = 20, children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    let animacion
    const dejarDeMirar = inView(
      el,
      () => {
        animacion = aparecer(el, { y, delay: delay / 1000 })
        dejarDeMirar()
      },
      { margin: MARGEN_APARICION },
    )
    return () => {
      dejarDeMirar()
      animacion?.stop()
    }
  }, [delay, y])

  return (
    <Etiqueta ref={ref} style={antesDeAparecer(y)} {...props}>
      {children}
    </Etiqueta>
  )
}
