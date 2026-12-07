import { useEffect, useRef, useState } from 'react'
import { animate } from 'motion/mini'
import { inView } from 'motion'
import { EASE, MARGEN_APARICION, menosMovimiento } from '../lib/movimiento.js'
import { Underline } from './HandUnderline.jsx'

const ENTRE_LINEAS = 0.08
const RESALTE_DESPUES = 0.14

// Título que entra por líneas: cada palabra sube desde abajo de su máscara y las líneas se escalonan
// 80 ms. Lo que va entre **asteriscos** entra último (+140 ms) y recién ahí se dibuja su subrayado a mano.
// Las líneas se miden al entrar en pantalla (dependen del ancho). Con movimiento reducido: solo fundido.
// Los lectores de pantalla leen el texto entero (sr-only); las piezas animadas quedan ocultas para ellos.
export default function RevealText({ text }) {
  const ref = useRef(null)
  const [subrayado, setSubrayado] = useState(null)
  const reducido = menosMovimiento()
  const partes = text.split(/\*\*(.+?)\*\*/)

  useEffect(() => {
    const el = ref.current
    let animaciones = []
    const dejarDeMirar = inView(
      el,
      () => {
        dejarDeMirar()
        const sinMovimiento = menosMovimiento()
        const palabras = [...el.querySelectorAll('[data-palabra]')]

        // Línea de cada palabra según la posición de su máscara
        let linea = -1
        let topLinea = -Infinity
        const lineas = palabras.map((palabra) => {
          const { top, height } = palabra.parentElement.getBoundingClientRect()
          if (top - topLinea > height / 2) {
            linea += 1
            topLinea = top
          }
          return linea
        })

        animaciones = palabras.map((palabra, i) =>
          animate(palabra, sinMovimiento ? { opacity: [0, 1] } : { transform: ['translateY(110%)', 'none'] }, {
            duration: 0.7,
            delay: lineas[i] * ENTRE_LINEAS,
            ease: EASE,
          }),
        )

        const resalte = el.querySelector('[data-resalte]')
        if (resalte) {
          const delay = Math.max(linea, 0) * ENTRE_LINEAS + RESALTE_DESPUES
          const keyframes = { opacity: [0, 1] }
          if (!sinMovimiento) keyframes.transform = ['translateY(0.4em)', 'none']
          animaciones.push(animate(resalte, keyframes, { duration: 0.6, delay, ease: EASE }))
          setSubrayado(Math.round((delay + 0.3) * 1000))
        }
      },
      { margin: MARGEN_APARICION },
    )
    return () => {
      dejarDeMirar()
      animaciones.forEach((animacion) => animacion.stop())
    }
  }, [text])

  return (
    <>
      <span className="sr-only">{partes.join('')}</span>
      <span ref={ref} aria-hidden="true">
        {partes.map((parte, index) =>
          index % 2 === 1 ? (
            <span
              key={index}
              data-resalte
              className="inline-block align-bottom"
              style={reducido ? { opacity: 0 } : { opacity: 0, transform: 'translateY(0.4em)' }}
            >
              <Underline dibujar={subrayado !== null} delay={subrayado ?? 0}>
                {parte}
              </Underline>
            </span>
          ) : (
            parte.split(/(\s+)/).map((palabra, j) =>
              !palabra ? null : /^\s+$/.test(palabra) ? (
                ' '
              ) : (
                // Máscara: el padding de abajo deja ver los descendentes (g, p, y) sin mover la línea
                <span key={`${index}-${j}`} className="inline-block overflow-hidden align-bottom pb-[0.15em] -mb-[0.15em]">
                  <span data-palabra className="inline-block" style={reducido ? { opacity: 0 } : { transform: 'translateY(110%)' }}>
                    {palabra}
                  </span>
                </span>
              ),
            )
          ),
        )}
      </span>
    </>
  )
}
