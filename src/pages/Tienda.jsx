import { useMemo, useRef } from 'react'
import { Link, useSearchParams } from 'react-router'
import { STORE_URL, whatsappUrl } from '../config.js'
import { TIENDA } from '../content.js'
import Doodle from '../components/Doodle.jsx'
import HandUnderline from '../components/HandUnderline.jsx'
import Reveal from '../components/Reveal.jsx'
import { WhatsAppIcon } from '../components/icons.jsx'
import Icono from '../components/tienda/Icono.jsx'
import MasProductos from '../components/tienda/MasProductos.jsx'
import ProductCard from '../components/tienda/ProductCard.jsx'
import { useCategorias, useProductos } from '../hooks/useCatalogo.js'
import { usePausaFueraDePantalla } from '../hooks/usePausaFueraDePantalla.js'
import { useSeo } from '../hooks/useSeo.js'
import { coincideBusqueda, plural } from '../lib/texto.js'

const PILDORA =
  'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition duration-200 active:scale-[0.96]'
const PILDORA_ACTIVA = `${PILDORA} border-arbell-blue bg-arbell-blue text-white shadow-sm shadow-arbell-blue/25`
const PILDORA_INACTIVA = `${PILDORA} border-slate-200 bg-white text-slate-700 hover:border-arbell-blue/40 hover:text-arbell-blue`

// Líneas de la categoría elegida: un escalón más chicas que las categorías
const PILDORA_LINEA =
  'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap transition duration-200 active:scale-[0.96]'
const LINEA_ACTIVA = `${PILDORA_LINEA} border-arbell-navy bg-arbell-navy text-white shadow-sm shadow-arbell-navy/20`
const LINEA_INACTIVA = `${PILDORA_LINEA} border-slate-200 bg-arbell-soft text-slate-600 hover:border-arbell-blue/40 hover:text-arbell-blue`
const FILA_PILDORAS =
  'custom-scroll -mx-3 flex gap-2 overflow-x-auto px-3 pb-0.5 sm:-mx-4 sm:px-4 md:mx-0 md:flex-wrap md:overflow-visible md:px-0'

const BOTON_WHATSAPP =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 active:scale-[0.96]'

// Columnas que ocupa el bloque "¿No encontrás lo que buscás?" en la grilla (2 / 3 / 4 columnas):
// los lugares libres de la última fila, o una fila entera si está completa. Clases escritas enteras
// para que Tailwind las encuentre.
const SPAN_MOBILE = ['col-span-2', 'col-span-1']
const SPAN_MD = ['md:col-span-3', 'md:col-span-1', 'md:col-span-2']
const SPAN_LG = ['lg:col-span-4', 'lg:col-span-1', 'lg:col-span-2', 'lg:col-span-3']
const libres = (n, columnas) => (columnas - (n % columnas)) % columnas

// Los primeros lugares de la grilla pueden quedar en la primera pantalla: entran con CSS, como el resto de
// la primera pantalla. El resto aparece con motion al llegar con el scroll, en cascada dentro de cada fila.
const EN_PRIMERA_PANTALLA = 4

function ItemGrilla({ i, className = '', children }) {
  if (i < EN_PRIMERA_PANTALLA) {
    return (
      <li className={`animate-fade-up ${className}`} style={{ animationDelay: `${i * 60}ms` }}>
        {children}
      </li>
    )
  }
  return (
    <Reveal as="li" delay={(i % 4) * 60} className={className}>
      {children}
    </Reveal>
  )
}
const espacioFinal = (n) => `${SPAN_MOBILE[libres(n, 2)]} ${SPAN_MD[libres(n, 3)]} ${SPAN_LG[libres(n, 4)]}`

function Encabezado() {
  // Fuera de pantalla, los círculos y el destello quedan en pausa
  const ref = useRef(null)
  usePausaFueraDePantalla(ref)

  return (
    <section ref={ref} className="relative overflow-hidden bg-linear-to-b from-[#004b8d] via-[#0063ad] to-arbell-blue text-white">
      <div aria-hidden="true" className="pointer-events-none">
        <div className="absolute -right-16 -top-20 w-64 h-64 lg:w-96 lg:h-96 rounded-full bg-white/10 blur-2xl animate-float-slow will-change-transform" />
        <div className="absolute -left-12 top-24 w-48 h-48 rounded-full bg-sky-300/15 blur-xl animate-float-slower will-change-transform" />
      </div>

      <div className="page-container relative pt-8 pb-20 lg:pt-14 lg:pb-28">
        <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold tracking-wide uppercase border border-white/25 animate-fade-up">
          <Icono nombre="bolsa" className="w-3.5 h-3.5 text-yellow-300" />
          {TIENDA.badge}
        </p>
        <h1 className="mt-3 text-[2rem] sm:text-4xl lg:text-5xl leading-[1.05] font-black tracking-tight [text-shadow:0_2px_12px_rgb(0_40_90/0.35)] animate-fade-up [animation-delay:80ms]">
          <HandUnderline text={TIENDA.titulo} />
        </h1>
        <p className="mt-3 max-w-md text-sm sm:text-base text-sky-100 animate-fade-up [animation-delay:160ms]">{TIENDA.bajada}</p>
        <p className="mt-2 font-hand text-2xl font-bold leading-none text-white/90 -rotate-2 animate-fade-up [animation-delay:240ms]">
          {TIENDA.firma}
        </p>

        <Doodle type="sparkle" twinkle delay={600} className="absolute right-6 top-8 w-10 h-10 lg:right-24 lg:top-12 lg:w-14 lg:h-14 text-amber-300" />
        <Doodle type="heart" delay={900} className="absolute right-16 bottom-16 w-8 h-8 lg:right-48 lg:bottom-24 lg:w-10 lg:h-10 rotate-12 text-white/50" />
      </div>

      {/* Onda inferior, igual a la del hero de la landing */}
      <svg
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px w-full h-8 md:h-12 lg:h-16 text-white"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0 70C180 110 360 120 600 92C840 64 1020 20 1200 26C1320 30 1390 48 1440 60V120H0Z" />
      </svg>
    </section>
  )
}

export default function Tienda() {
  const productos = useProductos()
  const categorias = useCategorias()
  const [params, setParams] = useSearchParams()
  const inputRef = useRef(null)

  // Filtros en la URL: ?cat=<slug de la categoría>&linea=<slug de la línea>&buscar=<texto>. Una categoría
  // o línea que no existe se ignora.
  const buscar = params.get('buscar') ?? ''
  const categoria = categorias.find((c) => c.slug === params.get('cat')) ?? null
  // Las líneas son las de la categoría elegida. Con una sola categoría no hay pastillas para elegirla:
  // sus líneas se muestran de entrada.
  const categoriaDeLineas = categoria ?? (categorias.length === 1 ? categorias[0] : null)
  const lineas = categoriaDeLineas?.lineas ?? []
  const linea = lineas.find((l) => l.slug === params.get('linea')) ?? null
  // Pastillas de líneas solo si separan algo: dos o más, o una que no tiene todos los productos de la categoría
  const mostrarLineas = lineas.length > 1 || (lineas.length === 1 && lineas[0].cantidad < categoriaDeLineas.cantidad)
  const hayFiltros = Boolean(categoria || linea || buscar.trim())

  const resultados = useMemo(
    () =>
      productos.filter(
        (p) =>
          (!categoria || p.categoriaSlug === categoria.slug) &&
          (!linea || (p.categoriaSlug === categoriaDeLineas.slug && p.lineaSlug === linea.slug)) &&
          coincideBusqueda(p, buscar),
      ),
    [productos, categoria, categoriaDeLineas, linea, buscar],
  )

  // "Inspiraciones · Fragancias masculinas · Tienda"
  useSeo({
    titulo: [linea?.nombre, categoria?.nombre, TIENDA.seo.titulo].filter(Boolean).join(' · '),
    descripcion: TIENDA.seo.descripcion,
  })

  const aUrl = (next) => {
    const query = next.toString()
    return query ? `/tienda?${query}` : '/tienda'
  }

  // Link de una categoría (o de "Todas"), conservando lo buscado. Cambiar de categoría saca la línea.
  const urlCategoria = (slug) => {
    const next = new URLSearchParams(params)
    next.delete('linea')
    if (slug) next.set('cat', slug)
    else next.delete('cat')
    return aUrl(next)
  }

  // Link de una línea (o de "Todas las líneas"), conservando lo buscado. Lleva siempre la categoría.
  const urlLinea = (slug) => {
    const next = new URLSearchParams(params)
    if (slug) {
      next.set('cat', categoriaDeLineas.slug)
      next.set('linea', slug)
    } else {
      next.delete('linea')
      // Con una sola categoría no hay pastilla para elegirla: "Todas las líneas" vuelve a toda la tienda
      if (categorias.length === 1) next.delete('cat')
    }
    return aUrl(next)
  }

  // La búsqueda reemplaza la URL (no llena el historial con cada letra)
  const cambiarBusqueda = (valor) => {
    const next = new URLSearchParams(params)
    if (valor) next.set('buscar', valor)
    else next.delete('buscar')
    setParams(next, { replace: true })
  }

  // Consulta por WhatsApp desde "¿No encontrás lo que buscás?": con lo buscado, si hay algo
  const mensajeBusqueda = buscar.trim() ? `¡Hola! Estoy buscando: ${buscar.trim()}` : undefined

  // "11 productos en Fragancias masculinas · Inspiraciones"
  const donde = [categoria?.nombre, linea?.nombre].filter(Boolean).join(' · ')
  const contador = [
    plural(resultados.length, 'producto', 'productos'),
    donde && `en ${donde}`,
    buscar.trim() && `para «${buscar.trim()}»`,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <Encabezado />

      <div className="page-container relative z-10 -mt-10 lg:-mt-14 pb-4">
        {productos.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white px-6 py-12 text-center shadow-xl shadow-arbell-navy/10">
            <Doodle type="spiral" className="mx-auto w-14 h-14 text-arbell-blue/60" />
            <p className="mt-4 text-xl font-black text-arbell-navy">{TIENDA.vacia.titulo}</p>
            <p className="mx-auto mt-1 max-w-sm text-sm text-slate-600">{TIENDA.vacia.texto}</p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-arbell-blue px-5 py-3 text-sm font-bold text-white shadow-lg shadow-arbell-blue/25 transition duration-200 hover:-translate-y-0.5 hover:bg-[#006bb4] active:scale-[0.96]"
              >
                {TIENDA.vacia.catalogo}
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={BOTON_WHATSAPP}>
                <WhatsAppIcon className="w-5 h-5" />
                {TIENDA.producto.sinStockBoton}
              </a>
            </div>
          </div>
        ) : (
          <>
            {/* Buscador + categorías, en una card que se apoya sobre la onda (como el formulario de la landing) */}
            <div className="rounded-2xl border border-slate-100 bg-white p-3 sm:p-4 shadow-xl shadow-arbell-navy/10 animate-fade-up [animation-delay:200ms]">
              <label className="relative block">
                <span className="sr-only">{TIENDA.buscador}</span>
                <Icono
                  nombre="buscar"
                  className="pointer-events-none absolute left-3.5 top-1/2 w-5 h-5 -translate-y-1/2 text-slate-400"
                />
                <input
                  ref={inputRef}
                  type="search"
                  inputMode="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  value={buscar}
                  onChange={(event) => cambiarBusqueda(event.target.value)}
                  placeholder={TIENDA.buscador}
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-11 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition duration-200 hover:border-slate-300 focus:border-arbell-blue focus:ring-2 focus:ring-arbell-blue/25 [&::-webkit-search-cancel-button]:hidden"
                />
                {buscar && (
                  <button
                    type="button"
                    onClick={() => {
                      cambiarBusqueda('')
                      inputRef.current?.focus()
                    }}
                    aria-label="Borrar búsqueda"
                    className="absolute right-1.5 top-1/2 flex w-9 h-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                  >
                    <Icono nombre="cerrar" className="w-4 h-4" />
                  </button>
                )}
              </label>

              {categorias.length > 1 && (
                <nav aria-label="Categorías" className="mt-3">
                  <ul className={FILA_PILDORAS}>
                    <li>
                      <Link to={urlCategoria(null)} aria-current={!categoria ? 'true' : undefined} className={!categoria ? PILDORA_ACTIVA : PILDORA_INACTIVA}>
                        {TIENDA.todas}
                      </Link>
                    </li>
                    {categorias.map((c) => {
                      const activa = categoria?.slug === c.slug
                      return (
                        <li key={c.slug}>
                          <Link
                            to={urlCategoria(activa ? null : c.slug)}
                            aria-current={activa ? 'true' : undefined}
                            className={activa ? PILDORA_ACTIVA : PILDORA_INACTIVA}
                          >
                            {c.nombre}
                            <span className={`text-xs ${activa ? 'text-white/75' : 'text-slate-400'}`}>{c.cantidad}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              )}

              {/* Líneas de la categoría elegida, debajo de las categorías */}
              {mostrarLineas && (
                <nav
                  key={categoriaDeLineas.slug}
                  aria-label={`Líneas de ${categoriaDeLineas.nombre}`}
                  className={`mt-3 animate-fade-in ${categorias.length > 1 ? 'border-t border-slate-100 pt-3' : ''}`}
                >
                  <ul className={FILA_PILDORAS}>
                    <li>
                      <Link to={urlLinea(null)} aria-current={!linea ? 'true' : undefined} className={!linea ? LINEA_ACTIVA : LINEA_INACTIVA}>
                        {TIENDA.todasLineas}
                      </Link>
                    </li>
                    {lineas.map((l) => {
                      const activa = linea?.slug === l.slug
                      return (
                        <li key={l.slug}>
                          <Link
                            to={urlLinea(activa ? null : l.slug)}
                            aria-current={activa ? 'true' : undefined}
                            className={activa ? LINEA_ACTIVA : LINEA_INACTIVA}
                          >
                            {l.nombre}
                            <span className={`text-xs ${activa ? 'text-white/75' : 'text-slate-400'}`}>{l.cantidad}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <p aria-live="polite" className="text-sm font-semibold text-slate-600">
                {contador}
              </p>
              {hayFiltros && (
                <Link to="/tienda" className="link-underline shrink-0 rounded-sm text-sm font-bold text-arbell-blue">
                  {TIENDA.limpiar}
                </Link>
              )}
            </div>

            {resultados.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-arbell-soft px-6 py-12 text-center">
                <Doodle type="spiral" className="mx-auto w-14 h-14 text-arbell-blue/60" />
                <p className="mt-4 text-xl font-black text-arbell-navy">
                  {TIENDA.sinResultados.titulo}
                  {buscar.trim() && ` para «${buscar.trim()}»`}
                </p>
                <p className="mt-1 text-sm text-slate-600">{TIENDA.sinResultados.texto}</p>
                <div className="mt-6 flex flex-col items-center gap-4">
                  <Link
                    to="/tienda"
                    className="inline-flex items-center gap-2 rounded-xl bg-arbell-blue px-6 py-3 text-sm font-bold text-white shadow-lg shadow-arbell-blue/25 transition duration-200 hover:-translate-y-0.5 hover:bg-[#006bb4] active:scale-[0.96]"
                  >
                    {TIENDA.sinResultados.boton}
                  </Link>
                </div>
                <MasProductos mensaje={mensajeBusqueda} className="mt-8 border-t border-slate-200 pt-6" />
              </div>
            ) : (
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {resultados.map((producto, i) => (
                  <ItemGrilla key={producto.slug} i={i}>
                    <ProductCard producto={producto} />
                  </ItemGrilla>
                ))}
                {/* Último lugar de la grilla: ocupa lo que queda libre en la última fila (con 1 producto,
                    va al lado de la tarjeta); si la fila está completa, toma una fila entera */}
                <ItemGrilla i={resultados.length} className={espacioFinal(resultados.length)}>
                  <MasProductos enCaja mensaje={mensajeBusqueda} className="h-full min-h-40" />
                </ItemGrilla>
              </ul>
            )}
          </>
        )}
      </div>
    </>
  )
}
