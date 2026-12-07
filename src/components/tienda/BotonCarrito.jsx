import { AnimatePresence, m } from 'motion/react'
import { useCarrito } from '../../context/carrito.js'
import { plural } from '../../lib/texto.js'
import Icono from './Icono.jsx'

// Botón del header que abre el panel del carrito, con la cantidad de unidades
export default function BotonCarrito() {
  const { cantidadTotal, abrir } = useCarrito()
  return (
    <button
      type="button"
      onClick={abrir}
      aria-haspopup="dialog"
      aria-label={cantidadTotal ? `Abrir carrito (${plural(cantidadTotal, 'unidad', 'unidades')})` : 'Abrir carrito'}
      className="relative flex items-center justify-center w-10 h-10 rounded-full text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-arbell-blue active:bg-slate-200"
    >
      <Icono nombre="bolsa" className="w-6 h-6" strokeWidth={1.8} />
      {/* El número hace "pop" (1,6 → 0,9 → 1) cada vez que cambia; no al cargar la página */}
      <AnimatePresence initial={false}>
        {cantidadTotal > 0 && (
          <m.span
            key={cantidadTotal}
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 min-w-[1.15rem] h-[1.15rem] px-1 rounded-full bg-arbell-blue text-white text-[10px] font-bold leading-[1.15rem] text-center ring-2 ring-white"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: [1.6, 0.9, 1], opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {cantidadTotal > 99 ? '99+' : cantidadTotal}
          </m.span>
        )}
      </AnimatePresence>
    </button>
  )
}
