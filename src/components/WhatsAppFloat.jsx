import { useEffect, useState } from 'react'
import { scrollDiferido } from '../lib/scrollDiferido.js'
import { whatsappUrl } from '../config.js'
import { WhatsAppIcon } from './icons.jsx'

// Píxeles de scroll a partir de los cuales aparece el botón (y queda: no se va al volver arriba)
const SHOW_AFTER_PX = 300

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(() => window.scrollY > SHOW_AFTER_PX)

  useEffect(() => {
    if (visible) return
    return scrollDiferido((_, { y }) => {
      if (y.current > SHOW_AFTER_PX) setVisible(true)
    })
  }, [visible])

  return (
    <aside
      className={`fixed bottom-4 right-4 z-50 flex items-center transition duration-500 ease-spring ${
        visible ? 'visible opacity-100 translate-y-0 scale-100' : 'invisible opacity-0 translate-y-6 scale-75'
      }`}
    >
      <a
        aria-label="Contactar a una Experta en Belleza por WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl hover:shadow-emerald-500/30 hover:scale-105 active:scale-90 transition duration-200"
        href={whatsappUrl()}
        rel="noopener noreferrer"
        target="_blank"
      >
        {/* Tooltip: solo desktop, aparece con hover o foco de teclado */}
        <span
          aria-hidden="true"
          className="hidden lg:block absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold whitespace-nowrap shadow-lg pointer-events-none opacity-0 translate-x-1 transition duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
        >
          ¿Hablamos?
        </span>
        {/* "Saludo" cada ~8 s, solo una vez visible. Loop CSS: se frena con la pestaña oculta (data-pausa) */}
        <span className={`block ${visible ? 'animate-wiggle' : ''}`}>
          <WhatsAppIcon className="w-7 h-7" />
        </span>
      </a>
    </aside>
  )
}
