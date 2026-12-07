import { useEffect, useRef } from 'react'
import { animate } from 'motion/mini'
import { useCarrito } from '../../context/carrito.js'
import { menosMovimiento } from '../../lib/movimiento.js'
import { plural } from '../../lib/texto.js'
import { precargarCarritoPanel } from './cargarCarritoPanel.js'
import Icono from './Icono.jsx'

// Botón del header que abre el panel del carrito, con la cantidad de unidades. Es el destino del vuelo al
// carrito (data-carrito-destino); el número salta cuando aterriza el producto.
export default function BotonCarrito() {
  const { cantidadTotal, abrir } = useCarrito()
  const numeroRef = useRef(null)
  const anterior = useRef(cantidadTotal)

  // El número hace "pop" (1,6 → 0,9 → 1) cada vez que cambia; no al cargar la página
  useEffect(() => {
    if (anterior.current === cantidadTotal) return
    anterior.current = cantidadTotal
    if (!numeroRef.current || menosMovimiento()) return
    const animacion = animate(
      numeroRef.current,
      { transform: ['scale(0.3)', 'scale(1.6)', 'scale(0.9)', 'none'], opacity: [0, 1, 1, 1] },
      { duration: 0.45, ease: 'easeOut' },
    )
    return () => animacion.stop()
  }, [cantidadTotal])

  // Con la primera interacción (scroll, toque o tecla) se baja el panel: abre sin espera y no compite con la
  // carga de la página (ni con su LCP)
  useEffect(() => {
    const eventos = ['scroll', 'pointerdown', 'keydown']
    const dejar = () => eventos.forEach((evento) => window.removeEventListener(evento, precargar))
    function precargar() {
      dejar()
      precargarCarritoPanel()
    }
    eventos.forEach((evento) => window.addEventListener(evento, precargar, { passive: true }))
    return dejar
  }, [])

  return (
    <button
      type="button"
      onClick={abrir}
      onPointerEnter={precargarCarritoPanel}
      onFocus={precargarCarritoPanel}
      data-carrito-destino
      aria-haspopup="dialog"
      aria-label={cantidadTotal ? `Abrir carrito (${plural(cantidadTotal, 'unidad', 'unidades')})` : 'Abrir carrito'}
      className="relative flex items-center justify-center w-10 h-10 rounded-full text-slate-700 transition duration-200 hover:bg-slate-100 hover:text-arbell-blue active:bg-slate-200 active:scale-90"
    >
      <Icono nombre="bolsa" className="w-6 h-6" strokeWidth={1.8} />
      {cantidadTotal > 0 && (
        <span
          ref={numeroRef}
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 min-w-[1.15rem] h-[1.15rem] px-1 rounded-full bg-arbell-blue text-white text-[10px] font-bold leading-[1.15rem] text-center ring-2 ring-white"
        >
          {cantidadTotal > 99 ? '99+' : cantidadTotal}
        </span>
      )}
    </button>
  )
}
