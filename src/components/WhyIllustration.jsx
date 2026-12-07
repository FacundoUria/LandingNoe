import { m } from 'motion/react'
import { EASE_SALTO } from '../lib/movimiento.js'

// Mini ilustraciones (solo HTML/CSS/SVG) del panel de "¿Por qué elegir Bellissima?".
// Cada una se anima al montarse (motion); el padre la vuelve a montar cada vez que se activa el tema.
// Con movimiento reducido motion no desplaza ni escala: quedan los fundidos hasta el estado final.

const SPARKLE_PATH = 'M24 4C25.6 15.5 28.5 20.6 44 23.6C29.2 26.1 25.9 30.4 24.3 44C22.5 30.8 19.4 26.7 4 24.3C18.7 21.4 22.1 16.3 24 4Z'
const CHECK_PATH = 'M4.5 12.75l6 6 9-13.5'

// Materiales listos: 3 posteos en abanico que se abren como cartas
function Posteos() {
  const cards = [
    { x: '-58%', rotate: -14, color: 'bg-pink-300', delay: 0.12 },
    { x: '0%', rotate: 0, color: 'bg-arbell-accent', delay: 0, sparkle: true },
    { x: '58%', rotate: 14, color: 'bg-amber-300', delay: 0.24 },
  ]
  return (
    <div className="relative w-40 lg:w-48 h-full">
      {cards.map(({ x, rotate, color, delay, sparkle }) => (
        <m.div
          key={rotate}
          className={`absolute left-1/2 top-1/2 -ml-8 -mt-10 lg:-ml-10 lg:-mt-12 w-16 h-20 lg:w-20 lg:h-24 rounded-lg bg-white p-1.5 shadow-lg shadow-black/25 origin-bottom ${
            sparkle ? 'z-10' : ''
          }`}
          initial={{ opacity: 0, x: '0%', rotate: 0, scale: 0.85 }}
          animate={{ opacity: 1, x, rotate, scale: 1 }}
          transition={{ duration: 0.6, delay, ease: EASE_SALTO }}
        >
          <div className={`relative h-1/2 rounded-md ${color}`}>
            {sparkle && (
              <svg className="absolute right-1 top-1 w-4 h-4 text-white" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                <path d={SPARKLE_PATH} />
              </svg>
            )}
          </div>
          <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-slate-200" />
          <div className="mt-1 h-1.5 w-3/5 rounded-full bg-slate-200" />
        </m.div>
      ))}
    </div>
  )
}

// Burbuja que llega con un "pop" desde su lado (origin-bottom-left/right en className)
function Burbuja({ delay, className, children }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.32, delay, ease: EASE_SALTO }}
    >
      {children}
    </m.div>
  )
}

// Acompañamiento 1 a 1: dos burbujas de chat que llegan una tras otra
function Chat({ textos }) {
  return (
    <div className="flex h-full w-full max-w-xs flex-col justify-center gap-2 text-xs lg:text-sm font-semibold">
      <Burbuja delay={0.15} className="self-end rounded-2xl rounded-br-sm bg-white/90 px-3 py-2 text-slate-700 shadow-md origin-bottom-right">
        {textos[0]}
      </Burbuja>
      <Burbuja delay={0.8} className="self-start rounded-2xl rounded-bl-sm bg-arbell-accent px-3 py-2 text-white shadow-md origin-bottom-left">
        {textos[1]}
      </Burbuja>
    </div>
  )
}

// Insignia que se "enciende": parte apagada (blanco translúcido) y su color aparece encima con un saltito.
// className: tamaño y forma; color: fondo encendido; colorIcono: [apagado, encendido] del ícono.
function Luz({ delay, className, color, colorIcono, children }) {
  return (
    <m.span
      className={`relative flex items-center justify-center shadow-md ${className}`}
      initial={{ scale: 0.85 }}
      animate={{ scale: [0.85, 1.12, 1] }}
      transition={{ duration: 0.5, delay, times: [0, 0.6, 1], ease: 'easeOut' }}
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-[inherit] bg-white/12" />
      <m.span
        aria-hidden="true"
        className={`absolute inset-0 rounded-[inherit] ${color}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay }}
      />
      <m.span
        className="relative flex"
        initial={{ color: colorIcono[0] }}
        animate={{ color: colorIcono[1] }}
        transition={{ duration: 0.3, delay }}
      >
        {children}
      </m.span>
    </m.span>
  )
}

// Capacitación: un camino con 3 insignias que se van encendiendo
function Camino({ textos }) {
  return (
    <div className="relative flex h-full w-full max-w-sm items-center">
      <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-[30%] border-t-2 border-dashed border-white/30" />
      <ol className="relative grid w-full grid-cols-3">
        {textos.map((texto, index) => (
          <li key={texto} className="flex flex-col items-center gap-1.5 text-center">
            <Luz
              delay={0.3 + index * 0.5}
              className="w-10 h-10 lg:w-11 lg:h-11 rounded-full"
              color="bg-amber-300"
              colorIcono={['rgba(255, 255, 255, 0.5)', '#003366']}
            >
              <svg className="w-5 h-5" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                <path d={SPARKLE_PATH} />
              </svg>
            </Luz>
            <span className="text-[11px] lg:text-xs font-semibold leading-tight text-white/90">{texto}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

// Asesoramiento: una mini rutina con checks que se tildan en orden (el tilde se dibuja: trazo CSS)
function Rutina({ textos }) {
  return (
    <ol className="flex h-full flex-col justify-center gap-1.5 lg:gap-2">
      {textos.map((texto, index) => {
        const delay = 250 + index * 450
        return (
          <li key={texto} className="flex items-center gap-2.5 text-xs lg:text-sm font-semibold text-white">
            <Luz
              delay={delay / 1000}
              className="w-5 h-5 lg:w-6 lg:h-6 rounded-md"
              color="bg-emerald-400"
              colorIcono={['rgba(255, 255, 255, 0.5)', 'rgba(255, 255, 255, 1)']}
            >
              <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={CHECK_PATH} pathLength="1" strokeDasharray="1" strokeDashoffset="1" className="animate-draw" style={{ animationDelay: `${delay + 150}ms` }} />
              </svg>
            </Luz>
            {texto}
          </li>
        )
      })}
    </ol>
  )
}

const ILLUSTRATIONS = { posteos: Posteos, chat: Chat, camino: Camino, rutina: Rutina }

export default function WhyIllustration({ tipo, textos }) {
  const Illustration = ILLUSTRATIONS[tipo]
  return Illustration ? <Illustration textos={textos} /> : null
}
