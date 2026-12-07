import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { whatsappUrl } from '../config.js'
import { TIENDA } from '../content.js'
import Doodle from '../components/Doodle.jsx'
import { WhatsAppIcon } from '../components/icons.jsx'
import Cantidad from '../components/tienda/Cantidad.jsx'
import FotoProducto from '../components/tienda/FotoProducto.jsx'
import Icono from '../components/tienda/Icono.jsx'
import NotaPrecio from '../components/tienda/NotaPrecio.jsx'
import ProductCard, { Etiqueta } from '../components/tienda/ProductCard.jsx'
import { useCarrito } from '../context/carrito.js'
import { useProducto, useProductos } from '../hooks/useCatalogo.js'
import { useSacudida } from '../hooks/useSacudida.js'
import { recortar, useSeo } from '../hooks/useSeo.js'
import { fotosDeVariante } from '../services/productos.js'
import { linkConsultaPrecio } from '../lib/pedido.js'
import { volarAlCarrito } from '../lib/vueloAlCarrito.js'
import { formatPrecio } from '../lib/texto.js'
import Pop from '../components/Pop.jsx'
import Roll from '../components/Roll.jsx'
import NoEncontrado from './NoEncontrado.jsx'

const { producto: P } = TIENDA

export default function Producto() {
  const { slug } = useParams()
  const producto = useProducto(slug)
  if (!producto) return <NoEncontrado tipo="producto" />
  // key: al pasar a otro producto (relacionados) se reinician la variante y la cantidad
  return <Detalle key={producto.slug} producto={producto} />
}

function Migas({ producto }) {
  return (
    <nav aria-label="Migas de pan" className="text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/tienda" className="link-underline rounded-sm hover:text-arbell-blue">
            {TIENDA.seo.titulo}
          </Link>
        </li>
        {producto.categoria && (
          <>
            <li aria-hidden="true" className="text-slate-300">
              /
            </li>
            <li>
              <Link to={`/tienda?cat=${producto.categoriaSlug}`} className="link-underline rounded-sm hover:text-arbell-blue">
                {producto.categoria}
              </Link>
            </li>
            {producto.linea && (
              <>
                <li aria-hidden="true" className="text-slate-300">
                  /
                </li>
                <li>
                  <Link
                    to={`/tienda?cat=${producto.categoriaSlug}&linea=${producto.lineaSlug}`}
                    className="link-underline rounded-sm hover:text-arbell-blue"
                  >
                    {producto.linea}
                  </Link>
                </li>
              </>
            )}
          </>
        )}
      </ol>
    </nav>
  )
}

// Familia olfativa, "Inspirada en" y presentación, debajo del nombre (los que el producto tenga)
function Datos({ producto }) {
  const datos = [
    [P.familia, producto.familia],
    [P.inspiradaEn, producto.inspiradaEn],
    [P.presentacion, producto.presentacion],
  ].filter(([, valor]) => valor)
  if (!datos.length) return null
  return (
    <dl className="mt-3 space-y-1 text-sm sm:text-[15px]">
      {datos.map(([etiqueta, valor]) => (
        <div key={etiqueta} className="flex flex-wrap gap-x-1.5">
          <dt className="text-slate-500">{etiqueta}:</dt>
          <dd className="font-semibold text-slate-800">{valor}</dd>
        </div>
      ))}
    </dl>
  )
}

// Recuadro de la pirámide olfativa y de los componentes
const BLOQUE = 'mt-5 rounded-2xl border border-arbell-blue/10 bg-arbell-soft p-4 sm:p-5'

// Descripción, destacados (chips de ingredientes o atributos), pirámide olfativa (salida, corazón y fondo,
// cada nivel con su aclaración) y componentes. Sin notas no hay pirámide; sin componentes, no hay bloque.
function Descripcion({ producto }) {
  const { notas, componentes } = producto
  const filas = notas
    ? [
        [P.salida, P.salidaAyuda, notas.salida],
        [P.corazon, P.corazonAyuda, notas.corazon],
        [P.fondo, P.fondoAyuda, notas.fondo],
      ].filter(([, , valor]) => valor)
    : []
  return (
    <>
      {producto.descripcion && (
        <p className="mt-5 whitespace-pre-line text-[15px] leading-relaxed text-slate-600">{producto.descripcion}</p>
      )}
      {producto.destacados.length > 0 && (
        <ul aria-label={P.destacados} className="mt-4 flex flex-wrap gap-2">
          {producto.destacados.map((d) => (
            <li
              key={d}
              className="rounded-full border border-arbell-blue/15 bg-arbell-light/60 px-3 py-1 text-[13px] font-semibold text-arbell-dark"
            >
              {d}
            </li>
          ))}
        </ul>
      )}
      {filas.length > 0 && (
        <section aria-labelledby="notas" className={BLOQUE}>
          <h2 id="notas" className="text-sm font-bold text-arbell-navy">
            {P.notas}
          </h2>
          {/* De arriba hacia abajo, como se siente el perfume: una línea une los tres niveles */}
          <dl className="mt-3 ml-1 space-y-3.5 border-l-2 border-arbell-blue/15 pl-4">
            {filas.map(([etiqueta, ayuda, valor]) => (
              <div key={etiqueta} className="relative text-sm">
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-1 size-2.5 rounded-full bg-arbell-blue ring-4 ring-arbell-soft"
                />
                <dt>
                  <span className="font-bold text-arbell-blue">{etiqueta}</span>
                  <span className="block text-xs text-slate-500">{ayuda}</span>
                </dt>
                <dd className="mt-1 text-slate-700 first-letter:uppercase">{valor}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {componentes.length > 0 && (
        <section aria-labelledby="componentes" className={BLOQUE}>
          <h2 id="componentes" className="text-sm font-bold text-arbell-navy">
            {P.componentes}
          </h2>
          <dl className="mt-3 space-y-3">
            {componentes.map(({ nombre, descripcion }) => (
              <div key={nombre} className="text-sm">
                <dt className="font-bold text-arbell-blue">{nombre}</dt>
                {descripcion && <dd className="mt-0.5 text-slate-700 first-letter:uppercase">{descripcion}</dd>}
              </div>
            ))}
          </dl>
        </section>
      )}
    </>
  )
}

// Sin precio: en lugar de cantidad y "Agregar al carrito", la consulta por WhatsApp con el nombre del producto
function ConsultarPrecio({ producto }) {
  return (
    <a
      href={linkConsultaPrecio(producto)}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 active:scale-[0.96]"
    >
      <WhatsAppIcon className="w-5 h-5" />
      {TIENDA.consultarWhatsapp}
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  )
}

function SinStock({ producto }) {
  return (
    <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
      <p className="flex items-center gap-2 text-lg font-black text-arbell-navy">
        <Doodle type="spiral" className="w-7 h-7 shrink-0 text-amber-500" />
        {P.sinStock}
      </p>
      <p className="mt-1 text-sm text-slate-700">{P.sinStockTexto}</p>
      <a
        href={whatsappUrl(`¡Hola! Quería consultar por ${producto.nombre}, que figura sin stock en la tienda.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-emerald-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-600 active:scale-[0.96]"
      >
        <WhatsAppIcon className="w-5 h-5" />
        {P.sinStockBoton}
      </a>
    </div>
  )
}

function Detalle({ producto }) {
  const { agregar } = useCarrito()
  const todos = useProductos()
  const [variante, setVariante] = useState(null)
  const [cantidad, setCantidad] = useState(1)
  // Intentos de agregar sin elegir la opción (0 = ninguno): cada uno sacude el aviso
  const [faltaVariante, setFaltaVariante] = useState(0)
  const avisoRef = useRef(null)
  useSacudida(avisoRef, faltaVariante)
  const fotoRef = useRef(null)
  const botonRef = useRef(null)
  const [agregado, setAgregado] = useState(false)
  const tieneVariantes = producto.variantes.length > 0

  useSeo({
    titulo: producto.nombre,
    descripcion: producto.stock
      ? recortar(producto.descripcion || `${producto.nombre} en la tienda de Distribuidora Bellissima. Pedilo por WhatsApp.`)
      : `${producto.nombre}: sin stock por ahora. Consultanos por WhatsApp.`,
  })

  // Relacionados: otros de la misma categoría con stock, primero los de la misma línea
  const mismaCategoria = todos.filter((p) => p.categoriaSlug === producto.categoriaSlug && p.slug !== producto.slug)
  const relacionados = [
    ...mismaCategoria.filter((p) => p.lineaSlug === producto.lineaSlug),
    ...mismaCategoria.filter((p) => p.lineaSlug !== producto.lineaSlug),
  ].slice(0, 4)
  const sinPrecio = producto.precio == null
  // Al elegir una variante con foto propia, la foto cambia
  const { imagen } = fotosDeVariante(producto, variante)

  // Las fotos de las variantes se piden de antemano: al elegir una, el cambio es inmediato
  useEffect(() => {
    for (const fotos of Object.values(producto.fotosVariantes)) new Image().src = fotos.imagen
  }, [producto])

  useEffect(() => {
    if (!agregado) return
    const timer = setTimeout(() => setAgregado(false), 1800)
    return () => clearTimeout(timer)
  }, [agregado])

  // Vuela desde la foto (o desde el botón, si la foto ya quedó fuera de la pantalla) y, cuando aterriza en
  // la bolsa, el producto entra al carrito y se abre el panel
  const agregarAlCarrito = () => {
    if (tieneVariantes && !variante) {
      setFaltaVariante((n) => n + 1)
      document.getElementById('variantes')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setAgregado(true)
    const foto = fotoRef.current?.getBoundingClientRect()
    const fotoALaVista = foto && foto.top + foto.height / 2 > 0 && foto.top + foto.height / 2 < window.innerHeight
    volarAlCarrito(fotoALaVista ? fotoRef.current : botonRef.current, imagen).then(() =>
      agregar(producto, variante, cantidad, { abrirPanel: true }),
    )
  }

  const consulta = whatsappUrl(`¡Hola! Tengo una consulta sobre ${producto.nombre}${variante ? ` (${variante})` : ''}.`)

  return (
    <div className="page-container pt-5 pb-4 lg:pt-8">
      <Migas producto={producto} />

      <div className="mt-4 grid gap-6 md:grid-cols-2 md:gap-10 lg:gap-14">
        <div className="md:sticky md:top-24 md:self-start animate-photo-in">
          <div ref={fotoRef} className="relative aspect-square overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
            <FotoProducto
              carga="prioridad"
              src={imagen}
              alt={variante ? `${producto.nombre} (${variante})` : producto.nombre}
              className={producto.stock ? '' : 'opacity-60 grayscale'}
            />
            <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
              {producto.destacado && producto.stock && (
                <span className="rounded-full bg-amber-300 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-arbell-navy shadow-sm">
                  ★ {TIENDA.destacado}
                </span>
              )}
              {producto.etiqueta && producto.stock && <Etiqueta grande texto={producto.etiqueta} />}
              {!producto.stock && (
                <span className="rounded-full bg-arbell-navy px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  {P.sinStock}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          {producto.categoria && (
            <p className="text-xs font-bold uppercase tracking-wider text-arbell-blue">
              {[producto.categoria, producto.linea].filter(Boolean).join(' · ')}
            </p>
          )}
          <h1 className="mt-1 text-2xl sm:text-3xl lg:text-4xl font-black leading-tight tracking-tight text-arbell-navy text-balance">
            {producto.nombre}
          </h1>
          <Datos producto={producto} />

          {producto.stock && sinPrecio ? (
            <>
              <p className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-arbell-navy">{TIENDA.consultarPrecio}</p>
              <Descripcion producto={producto} />
              <ConsultarPrecio producto={producto} />
            </>
          ) : producto.stock ? (
            <>
              <p className="mt-4 text-3xl font-black tracking-tight text-arbell-navy">{formatPrecio(producto.precio)}</p>
              <NotaPrecio className="mt-0.5 text-xs" />

              <Descripcion producto={producto} />

              {tieneVariantes && (
                <fieldset id="variantes" className="mt-6 scroll-mt-24">
                  <legend className="text-sm font-bold text-slate-800">{P.elegirOpcion}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {producto.variantes.map((v) => (
                      <label
                        key={v}
                        className="cursor-pointer rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition duration-200 hover:border-arbell-blue/50 hover:text-arbell-blue has-checked:border-arbell-blue has-checked:bg-arbell-blue has-checked:text-white has-checked:shadow-sm has-checked:shadow-arbell-blue/25 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-arbell-blue"
                      >
                        <input
                          type="radio"
                          name="variante"
                          value={v}
                          checked={variante === v}
                          onChange={() => {
                            setVariante(v)
                            setFaltaVariante(0)
                          }}
                          className="sr-only"
                        />
                        {v}
                      </label>
                    ))}
                  </div>
                  {faltaVariante > 0 && (
                    <p ref={avisoRef} role="alert" className="mt-2 text-sm font-semibold text-red-600">
                      {P.faltaOpcion}
                    </p>
                  )}
                </fieldset>
              )}

              <div className="mt-6 flex items-center gap-3">
                <Cantidad valor={cantidad} onChange={setCantidad} etiqueta={P.cantidad} />
                <button
                  ref={botonRef}
                  type="button"
                  onClick={agregarAlCarrito}
                  className={`group relative flex-1 inline-flex items-center justify-center gap-2 overflow-hidden brillo-hover rounded-xl px-3 sm:px-4 py-3.5 text-[13px] sm:text-sm font-extrabold uppercase tracking-wide sm:tracking-wider text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.96] ${agregado ? 'bg-emerald-500 shadow-emerald-500/25' : 'bg-arbell-blue shadow-arbell-blue/25 hover:bg-[#006bb4] hover:shadow-arbell-blue/40'}`}
                >
                  {agregado ? (
                    <Pop key="ok" className="inline-flex items-center gap-2">
                      <Icono nombre="check" className="w-5 h-5" strokeWidth={2.5} />
                      {TIENDA.agregado}
                    </Pop>
                  ) : (
                    <>
                      <Icono nombre="bolsa" className="relative hidden sm:block w-5 h-5" />
                      <Roll>{P.agregar}</Roll>
                    </>
                  )}
                </button>
              </div>

              <a
                href={consulta}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span className="link-underline">{P.consulta}</span>
              </a>
            </>
          ) : (
            <>
              <SinStock producto={producto} />
              <Descripcion producto={producto} />
            </>
          )}
        </div>
      </div>

      {relacionados.length > 0 && (
        <section aria-labelledby="relacionados" className="mt-14 lg:mt-20">
          <div className="flex items-center gap-2">
            <h2 id="relacionados" className="text-xl sm:text-2xl font-black tracking-tight text-arbell-navy">
              {P.relacionados} {producto.categoria}
            </h2>
            <Doodle type="sparkle" className="w-6 h-6 text-amber-400" />
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {relacionados.map((p) => (
              <li key={p.slug}>
                <ProductCard producto={p} Titulo="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
