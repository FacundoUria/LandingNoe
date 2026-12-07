import { useEffect, useRef, useState } from 'react'
import { scrollDiferido } from '../lib/scrollDiferido.js'
import { SECTION_IDS } from '../config.js'
import { COMO_EMPEZAR } from '../content.js'
import { menosMovimiento } from '../lib/movimiento.js'
import Reveal from './Reveal.jsx'
import RevealText from './RevealText.jsx'
import Wave from './Wave.jsx'

// Desktop: los pasos van en fila (lg:grid-cols-3) y la línea es horizontal
const EN_FILA_QUERY = '(min-width: 64rem)'

// Línea que une los números y se "dibuja" con el scroll (motion). Al cambiar el tamaño mide los centros de
// los círculos y ubica la línea entre el primero y el último; motion da el progreso en cada frame de scroll
// y el trazo se actualiza por estilo directo (sin re-render). Devuelve cuántos pasos alcanzó.
// Vertical (mobile): la punta sigue al 60 % del alto de la pantalla. Horizontal (desktop): se dibuja
// mientras la lista sube del 85 % al 45 % de la pantalla. Con movimiento reducido, completa.
function useStepsProgress(stepCount) {
  const listRef = useRef(null)
  const trackRef = useRef(null)
  const fillRef = useRef(null)
  const circleRefs = useRef([])
  const [reached, setReached] = useState(0)

  useEffect(() => {
    const list = listRef.current
    const track = trackRef.current
    const fill = fillRef.current
    if (!list || !track || !fill) return
    const enFila = window.matchMedia(EN_FILA_QUERY)
    let offsets = []
    let length = 0
    let dejarDeSeguir = () => {}

    function medir() {
      const listRect = list.getBoundingClientRect()
      const centers = circleRefs.current.map((circle) => {
        const rect = circle.getBoundingClientRect()
        return { x: rect.left + rect.width / 2 - listRect.left, y: rect.top + rect.height / 2 - listRect.top }
      })
      const first = centers[0]
      const last = centers[centers.length - 1]
      const vertical = !enFila.matches
      length = vertical ? last.y - first.y : last.x - first.x
      offsets = centers.map((center) => (vertical ? center.y - first.y : center.x - first.x))
      Object.assign(track.style, vertical
        ? { left: `${first.x - 1}px`, top: `${first.y}px`, width: '2px', height: `${length}px` }
        : { left: `${first.x}px`, top: `${first.y - 1}px`, width: `${length}px`, height: '2px' })
      fill.style.transformOrigin = vertical ? 'top' : 'left'
    }

    function pintar(progress) {
      const vertical = !enFila.matches
      const p = menosMovimiento() ? 1 : progress
      fill.style.transform = vertical ? `scaleY(${p})` : `scaleX(${p})`
      setReached(offsets.filter((offset) => p * length >= offset - 1).length)
    }

    function seguir() {
      dejarDeSeguir()
      medir()
      dejarDeSeguir = enFila.matches
        ? scrollDiferido(pintar, { target: list, offset: ['start 0.85', 'start 0.45'] })
        : scrollDiferido(pintar, { target: track, offset: ['start 0.6', 'end 0.6'] })
    }

    seguir()
    const observer = new ResizeObserver(medir)
    observer.observe(list)
    enFila.addEventListener('change', seguir)
    return () => {
      dejarDeSeguir()
      observer.disconnect()
      enFila.removeEventListener('change', seguir)
    }
  }, [stepCount])

  return { listRef, trackRef, fillRef, circleRefs, reached }
}

export default function HowToStart() {
  const { pasos } = COMO_EMPEZAR
  const { listRef, trackRef, fillRef, circleRefs, reached } = useStepsProgress(pasos.length)

  return (
    <section aria-labelledby="como-empezar-titulo" className="relative bg-arbell-light/50 py-20 lg:py-32">
      {/* Ondas arriba y abajo, como la del hero, para separar del blanco */}
      <Wave flip className="-top-px text-white" />
      <Wave className="-bottom-px text-white" />

      <div className="page-container relative">
        <div className="text-center">
          <h2 id="como-empezar-titulo" className="text-2xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            <RevealText text={COMO_EMPEZAR.titulo} />
          </h2>
          <Reveal as="p" delay={200} className="mt-2 text-sm lg:text-lg text-slate-500">
            {COMO_EMPEZAR.bajada}
          </Reveal>
        </div>

        <div ref={listRef} className="relative mt-8 lg:mt-12 lg:max-w-5xl lg:mx-auto">
          {/* Línea: fondo gris + trazo azul que crece con el scroll */}
          <div ref={trackRef} aria-hidden="true" className="absolute rounded-full bg-slate-200 overflow-hidden">
            <div ref={fillRef} className="w-full h-full bg-arbell-blue" style={{ transform: 'scale(0)' }} />
          </div>

          <ol className="grid gap-8 lg:grid-cols-3 lg:gap-10">
            {pasos.map(({ titulo, texto }, index) => {
              const lit = index < reached
              return (
                <li key={titulo} className="relative flex gap-4 lg:flex-col lg:items-center lg:text-center">
                  <span
                    ref={(element) => {
                      circleRefs.current[index] = element
                    }}
                    className={`relative z-10 shrink-0 flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 rounded-full border-2 text-lg lg:text-xl font-extrabold transition duration-500 ease-soft ${
                      lit
                        ? 'bg-arbell-blue border-arbell-blue text-white scale-105 shadow-lg shadow-arbell-blue/30'
                        : 'bg-white border-slate-200 text-slate-400'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className="pt-2 lg:pt-0">
                    <h3 className={`text-base lg:text-lg font-bold transition-colors duration-500 ${lit ? 'text-slate-900' : 'text-slate-500'}`}>
                      {titulo}
                    </h3>
                    <p className="mt-1 text-sm lg:text-base text-slate-500 leading-relaxed">{texto}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={`#${SECTION_IDS.formulario}`}
            className="group relative overflow-hidden brillo-hover inline-flex items-center gap-2 bg-arbell-blue text-white font-extrabold text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg shadow-arbell-blue/25 transition duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-xl hover:shadow-arbell-blue/35 active:scale-[0.96]"
          >
            {COMO_EMPEZAR.boton}
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
