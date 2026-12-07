import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useCarrito } from '../../context/carrito.js'
import { TIENDA } from '../../content.js'
import { useTarjeta3D } from '../../hooks/useTarjeta3D.js'
import { linkConsultaPrecio } from '../../lib/pedido.js'
import { formatPrecio } from '../../lib/texto.js'
import { volarAlCarrito } from '../../lib/vueloAlCarrito.js'
import { WhatsAppIcon } from '../icons.jsx'
import Pop from '../Pop.jsx'
import FotoProducto from './FotoProducto.jsx'
import Icono from './Icono.jsx'
import NotaPrecio from './NotaPrecio.jsx'

const BOTON =
  'relative mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-sm font-bold transition duration-200 active:scale-[0.96]'
const BOTON_AZUL = `${BOTON} border-transparent bg-arbell-blue text-white shadow-sm shadow-arbell-blue/20 hover:bg-[#006bb4] hover:shadow-md hover:shadow-arbell-blue/30`
const BOTON_WHATSAPP = `${BOTON} border-transparent bg-emerald-500 text-center text-[13px] leading-tight text-white shadow-sm shadow-emerald-500/20 hover:bg-emerald-600 hover:shadow-md hover:shadow-emerald-500/30 sm:text-sm`

/** Etiqueta del producto ("Promo"), sobre la foto en la tarjeta y en la página del producto. */
export function Etiqueta({ texto, grande = false }) {
  return (
    <span
      className={`inline-flex rounded-full bg-rose-500 font-extrabold uppercase tracking-wider text-white shadow-sm shadow-rose-500/30 ${grande ? 'px-2.5 py-1 text-[11px]' : 'px-2 py-0.5 text-[10px]'}`}
    >
      {texto}
    </span>
  )
}

/**
 * Tarjeta de la grilla: foto (con la etiqueta y la línea encima), categoría, nombre, precio y "Agregar".
 * Sin precio: "Consultar precio" y "Consultar por WhatsApp". Titulo: h2 en /tienda, h3 en relacionados.
 */
export default function ProductCard({ producto, Titulo = 'h2' }) {
  const { agregar } = useCarrito()
  const [agregado, setAgregado] = useState(false)
  const tarjetaRef = useRef(null)
  const fotoRef = useRef(null)
  const url = `/producto/${producto.slug}`
  useTarjeta3D(tarjetaRef)

  // "¡Agregado!" al instante; el producto entra al carrito cuando la foto aterriza en la bolsa
  function agregarConVuelo() {
    setAgregado(true)
    volarAlCarrito(fotoRef.current, producto.imagenChica).then(() => agregar(producto))
  }
  // Con variantes, la opción se elige en la página del producto
  const conVariantes = producto.variantes.length > 0
  const sinPrecio = producto.precio == null

  useEffect(() => {
    if (!agregado) return
    const timer = setTimeout(() => setAgregado(false), 1800)
    return () => clearTimeout(timer)
  }, [agregado])

  return (
    <article
      ref={tarjetaRef}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition duration-300 ease-soft hover:-translate-y-1 hover:shadow-lg hover:shadow-arbell-blue/10"
    >
      {/* Brillo que sigue al mouse (useTarjeta3D) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_var(--brillo-x,50%)_var(--brillo-y,0%),rgb(255_255_255/0.45),transparent_55%)]"
      />
      <Link
        ref={fotoRef}
        to={url}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-square overflow-hidden border-b border-slate-100 bg-white"
      >
        <FotoProducto src={producto.imagenChica} className="group-hover:scale-105" />
        {/* Etiquetas, una debajo de la otra: en una tarjeta angosta no entran lado a lado */}
        {(producto.destacado || producto.etiqueta || producto.linea) && (
          <span className="absolute left-2 top-2 flex flex-col items-start gap-1">
            {producto.destacado && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-arbell-navy shadow-sm">
                <svg className="w-2.5 h-2.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {TIENDA.destacado}
              </span>
            )}
            {producto.etiqueta && <Etiqueta texto={producto.etiqueta} />}
            {producto.linea && (
              <span className="rounded-full border border-slate-200/80 bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600 shadow-sm backdrop-blur-sm">
                {producto.linea}
              </span>
            )}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-arbell-blue">
          {producto.categoria}
          {/* Las etiquetas de la foto no se leen con lector de pantalla (el link de la foto está oculto) */}
          {[producto.linea, producto.etiqueta].filter(Boolean).map((t) => (
            <span key={t} className="sr-only">
              {' '}
              · {t}
            </span>
          ))}
        </p>
        <Titulo className="mt-1 line-clamp-2 text-sm sm:text-[15px] font-bold leading-snug text-slate-800">
          <Link to={url} className="rounded-sm transition-colors duration-200 hover:text-arbell-blue">
            {producto.nombre}
          </Link>
        </Titulo>

        <div className="mt-auto pt-2">
          {sinPrecio ? (
            <p className="text-base sm:text-lg font-extrabold tracking-tight text-arbell-navy">{TIENDA.consultarPrecio}</p>
          ) : (
            <>
              <p className="text-lg sm:text-xl font-black tracking-tight text-arbell-navy">{formatPrecio(producto.precio)}</p>
              <NotaPrecio className="mt-0.5" />
            </>
          )}

          {sinPrecio ? (
            <a href={linkConsultaPrecio(producto)} target="_blank" rel="noopener noreferrer" className={BOTON_WHATSAPP}>
              <WhatsAppIcon className="hidden sm:block w-4 h-4 shrink-0" />
              {TIENDA.consultarWhatsapp}
              <span className="sr-only"> sobre {producto.nombre} (se abre en otra pestaña)</span>
            </a>
          ) : conVariantes ? (
            <Link to={url} className={`${BOTON} border-arbell-blue/30 text-arbell-blue hover:border-arbell-blue hover:bg-arbell-light`}>
              {TIENDA.elegirOpcion}
              <Icono nombre="flecha" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={agregarConVuelo}
              className={agregado ? `${BOTON} border-transparent bg-emerald-500 text-white` : BOTON_AZUL}
            >
              {agregado ? (
                <Pop key="ok" className="inline-flex items-center gap-1.5">
                  <Icono nombre="check" className="w-4 h-4" strokeWidth={2.5} />
                  {TIENDA.agregado}
                </Pop>
              ) : (
                <>
                  <Icono nombre="bolsa" className="w-4 h-4" />
                  {TIENDA.agregar}
                </>
              )}
            </button>
          )}
          <span className="sr-only" aria-live="polite">
            {agregado ? `${producto.nombre}: agregado al carrito` : ''}
          </span>
        </div>
      </div>
    </article>
  )
}
