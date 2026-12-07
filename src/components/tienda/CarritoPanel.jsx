import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { animate } from 'motion/mini'
import { spring } from 'motion'
import { useCarrito } from '../../context/carrito.js'
import { TIENDA } from '../../content.js'
import { EASE, menosMovimiento } from '../../lib/movimiento.js'
import { linkPedido } from '../../lib/pedido.js'
import { formatPrecio } from '../../lib/texto.js'
import Doodle from '../Doodle.jsx'
import { WhatsAppIcon } from '../icons.jsx'
import Cantidad from './Cantidad.jsx'
import FotoProducto from './FotoProducto.jsx'
import Icono from './Icono.jsx'
import NotaPrecio from './NotaPrecio.jsx'
import Roll from '../Roll.jsx'

const { carrito: C } = TIENDA
const ENFOCABLES = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Mientras el panel está abierto: foco adentro, Escape cierra, la página de atrás no scrollea. */
function usePanelModal(ref, abierto, cerrar) {
  useEffect(() => {
    if (!abierto) return
    const previo = document.activeElement
    const panel = ref.current
    panel?.focus({ preventScroll: true })

    // Sin scroll atrás; el ancho de la barra de scroll se compensa para que nada salte
    const { overflow, paddingRight } = document.body.style
    const barra = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (barra > 0) document.body.style.paddingRight = `${barra}px`

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        cerrar()
        return
      }
      if (event.key !== 'Tab' || !panel) return
      const items = [...panel.querySelectorAll(ENFOCABLES)].filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const primero = items[0]
      const ultimo = items[items.length - 1]
      if (event.shiftKey && (document.activeElement === primero || document.activeElement === panel)) {
        event.preventDefault()
        ultimo.focus()
      } else if (!event.shiftKey && document.activeElement === ultimo) {
        event.preventDefault()
        primero.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      if (previo instanceof HTMLElement && previo.isConnected) previo.focus({ preventScroll: true })
    }
  }, [ref, abierto, cerrar])
}

// Cada línea: al quitarla se va hacia la izquierda y su lugar se cierra; recién ahí sale del carrito.
// (El espacio entre líneas es padding de cada <li>, así el cierre no deja saltos.)
function Linea({ linea, onNavegar }) {
  const { setCantidad, quitar } = useCarrito()
  const ref = useRef(null)
  const saliendo = useRef(false)
  const url = `/producto/${linea.slug}`
  const nombreCompleto = linea.variante ? `${linea.nombre} (${linea.variante})` : linea.nombre

  function quitarConSalida() {
    const li = ref.current
    if (saliendo.current) return
    saliendo.current = true
    if (!li || menosMovimiento()) {
      quitar(linea.clave)
      return
    }
    animate(li, { opacity: 0, transform: 'translateX(-40px)' }, { duration: 0.2, ease: 'easeIn' }).then(() => {
      li.style.overflow = 'hidden'
      animate(li, { height: [`${li.offsetHeight}px`, '0px'], paddingBottom: ['12px', '0px'] }, { duration: 0.22, ease: EASE }).then(() =>
        quitar(linea.clave),
      )
    })
  }

  return (
    <li ref={ref} data-linea className="pb-3">
      <div className={`flex gap-3 rounded-2xl border border-slate-100 bg-white p-3 shadow-xs ${linea.sinStock ? 'bg-slate-50' : ''}`}>
        <Link
          to={url}
          onClick={onNavegar}
          tabIndex={-1}
          aria-hidden="true"
          className={`size-20 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-white ${linea.sinStock ? 'opacity-50 grayscale' : ''}`}
        >
          <FotoProducto carga="normal" src={linea.imagen} />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                to={url}
                onClick={onNavegar}
                className="line-clamp-2 rounded-sm text-sm font-bold leading-snug text-slate-800 transition-colors hover:text-arbell-blue"
              >
                {linea.nombre}
              </Link>
              {linea.variante && <p className="mt-0.5 text-xs text-slate-500">{linea.variante}</p>}
              {linea.sinStock ? (
                <p className="mt-1 text-xs font-bold text-red-700">{C.sinStock}</p>
              ) : (
                <p className="mt-0.5 text-xs text-slate-500">{formatPrecio(linea.precio)} c/u</p>
              )}
            </div>
            <button
              type="button"
              onClick={quitarConSalida}
              aria-label={`Quitar ${nombreCompleto} del carrito`}
              className="-mr-1 -mt-1 flex w-9 h-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition duration-200 hover:bg-red-50 hover:text-red-600 active:scale-90"
            >
              <Icono nombre="basura" className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </button>
          </div>

          {!linea.sinStock && (
            <div className="mt-auto flex items-end justify-between gap-2 pt-2">
              <Cantidad
                chico
                valor={linea.cantidad}
                onChange={(n) => setCantidad(linea.clave, n)}
                etiqueta={`Cantidad de ${nombreCompleto}`}
              />
              <p className="text-base font-black text-arbell-navy">{formatPrecio(linea.precio * linea.cantidad)}</p>
            </div>
          )}
        </div>
      </div>
    </li>
  )
}

// Entra y sale con motion: el panel con un resorte (sale más rápido, sin rebote), el fondo con un fundido y,
// al abrir, las líneas en cascada. Si se cierra a mitad de camino, vuelve desde donde está. Con movimiento
// reducido, el panel solo se funde.
function useAnimacionPanel(panelRef, fondoRef, abierto) {
  useEffect(() => {
    const panel = panelRef.current
    const fondo = fondoRef.current
    const reducido = menosMovimiento()
    const animaciones = [animate(fondo, { opacity: abierto ? 1 : 0 }, { duration: abierto ? 0.3 : 0.25, ease: 'easeOut' })]

    if (reducido) animaciones.push(animate(panel, { opacity: abierto ? 1 : 0 }, { duration: 0.2, ease: 'easeOut' }))
    else if (abierto) animaciones.push(animate(panel, { transform: 'none' }, { type: spring, stiffness: 300, damping: 32 }))
    else animaciones.push(animate(panel, { transform: 'translateX(100%)' }, { duration: 0.28, ease: [0.4, 0, 1, 1] }))

    if (abierto) {
      panel.querySelectorAll('[data-linea]').forEach((li, i) => {
        const keyframes = { opacity: [0, 1] }
        if (!reducido) keyframes.transform = ['translateX(24px)', 'none']
        animaciones.push(animate(li, keyframes, { duration: 0.4, delay: 0.12 + Math.min(i, 6) * 0.05, ease: EASE }))
      })
    }
    return () => animaciones.forEach((animacion) => animacion.stop())
  }, [panelRef, fondoRef, abierto])
}

// Panel lateral del carrito. Baja y se monta la primera vez que se abre (ver App) y después queda montado.
// Se abre desde el header y al agregar desde la página de un producto; se cierra solo al cambiar de página
// (CarritoProvider).
export default function CarritoPanel() {
  const { lineas, cantidadTotal, total, abierto, cerrar, vaciar } = useCarrito()
  const panelRef = useRef(null)
  const fondoRef = useRef(null)
  const hayPedido = lineas.some((l) => !l.sinStock)

  usePanelModal(panelRef, abierto, cerrar)
  useAnimacionPanel(panelRef, fondoRef, abierto)

  return (
    // invisible recién después de la salida (transition de visibility: 300 ms)
    <div inert={!abierto} className={`fixed inset-0 z-[60] transition-[visibility] duration-300 ${abierto ? 'visible' : 'invisible'}`}>
      <div
        ref={fondoRef}
        aria-hidden="true"
        onClick={cerrar}
        style={{ opacity: 0 }}
        className="absolute inset-0 bg-arbell-navy/45 backdrop-blur-[2px]"
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="carrito-titulo"
        tabIndex={-1}
        style={menosMovimiento() ? { opacity: 0 } : { transform: 'translateX(100%)' }}
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-arbell-soft shadow-2xl outline-none sm:rounded-l-3xl"
      >
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-5 py-4 sm:rounded-tl-3xl">
          <h2 id="carrito-titulo" className="flex items-center gap-2 text-xl font-black tracking-tight text-arbell-navy">
            {C.titulo}
            {cantidadTotal > 0 && (
              <span className="rounded-full bg-arbell-light px-2 py-0.5 text-xs font-bold text-arbell-blue">{cantidadTotal}</span>
            )}
          </h2>
          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar carrito"
            className="flex w-10 h-10 items-center justify-center rounded-full text-slate-600 transition duration-200 hover:rotate-90 hover:bg-slate-100 active:scale-90"
          >
            <Icono nombre="cerrar" className="w-5 h-5" />
          </button>
        </div>

        {lineas.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            {abierto && <Doodle type="heart" className="w-16 h-16 text-arbell-blue/70" strokeWidth={2.2} />}
            <p className="mt-4 text-lg font-black text-arbell-navy">{C.vacio}</p>
            <p className="mt-1 text-sm text-slate-500">{C.vacioTexto}</p>
            <Link
              to="/tienda"
              onClick={cerrar}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-arbell-blue px-6 py-3 text-sm font-bold text-white shadow-lg shadow-arbell-blue/25 transition duration-200 hover:-translate-y-0.5 hover:bg-[#006bb4] active:scale-[0.96]"
            >
              {C.verTienda}
              <Icono nombre="flecha" className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto overscroll-contain px-4 py-4">
              {lineas.map((linea) => (
                <Linea key={linea.clave} linea={linea} onNavegar={cerrar} />
              ))}
              <li className="flex justify-end">
                <button
                  type="button"
                  onClick={vaciar}
                  className="link-underline rounded-sm text-xs font-semibold text-slate-500 hover:text-red-600"
                >
                  {C.vaciar}
                </button>
              </li>
            </ul>

            <div className="border-t border-slate-100 bg-white px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              <NotaPrecio className="text-right" />
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-sm font-extrabold uppercase tracking-wider text-slate-700">{C.total}</span>
                <span className="text-2xl font-black tracking-tight text-arbell-navy">{formatPrecio(total)}</span>
              </div>

              {hayPedido ? (
                <a
                  href={linkPedido(lineas)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden brillo-hover rounded-xl bg-emerald-500 px-4 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-xl active:scale-[0.96]"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <Roll>{C.pedir}</Roll>
                </a>
              ) : (
                <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3.5 text-center text-sm font-bold text-slate-500">{C.pedir}</p>
              )}

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-slate-600">
                <Icono nombre="check" className="w-4 h-4 shrink-0 text-emerald-500" strokeWidth={2.5} />
                {C.coordinamos}
              </p>
              <button
                type="button"
                onClick={cerrar}
                className="mt-2 w-full rounded-lg py-2 text-sm font-bold text-arbell-blue transition-colors hover:bg-arbell-light"
              >
                {C.seguir}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
