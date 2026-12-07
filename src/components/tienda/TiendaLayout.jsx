import { Component, Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { whatsappUrl } from '../../config.js'
import { TIENDA } from '../../content.js'
import { useFundidoDeRuta } from '../../hooks/useFundidoDeRuta.js'
import { olvidarConsultas } from '../../hooks/useCatalogo.js'
import Footer from '../Footer.jsx'
import Header from '../Header.jsx'

// Mientras cargan la página o los productos
function Cargando() {
  return (
    <div className="page-container min-h-[70vh] py-10" aria-busy="true">
      <p className="sr-only">Cargando…</p>
      <div className="h-9 w-48 rounded-xl esqueleto" />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="aspect-[3/4] rounded-2xl esqueleto" />
        ))}
      </div>
    </div>
  )
}

// Si el servicio de productos falla (más adelante, Supabase sin conexión): aviso con "Reintentar"
class ErrorTienda extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  reintentar = () => {
    olvidarConsultas()
    this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="page-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <p className="text-2xl font-black text-arbell-navy">{TIENDA.error.titulo}</p>
        <p className="mt-2 text-slate-600">{TIENDA.error.texto}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={this.reintentar}
            className="rounded-xl bg-arbell-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-[#006bb4] active:scale-[0.96]"
          >
            {TIENDA.error.boton}
          </button>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-emerald-500 px-6 py-3 text-sm font-bold text-emerald-700 transition hover:bg-emerald-50 active:scale-[0.96]"
          >
            {TIENDA.producto.sinStockBoton}
          </a>
        </div>
      </div>
    )
  }
}

// Los datos estructurados de la landing (preguntas frecuentes y evento, ver vite.config.js) vienen en
// index.html, que se sirve en todas las rutas: en la tienda se sacan para que Google no los asocie
// a estas páginas, y vuelven al salir.
function useSinDatosEstructuradosDeLaLanding() {
  useEffect(() => {
    const scripts = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
    scripts.forEach((script) => script.remove())
    return () => scripts.forEach((script) => document.head.appendChild(script))
  }, [])
}

// La página entra con un fundido corto si se llegó navegando (el header y el footer quedan quietos)
function Fundido({ children }) {
  return <div className={useFundidoDeRuta()}>{children}</div>
}

/** Header + página (/tienda, /producto/:slug, no encontrado) + footer. */
export default function TiendaLayout() {
  const { pathname } = useLocation()
  useSinDatosEstructuradosDeLaLanding()

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-800 antialiased selection:bg-arbell-blue selection:text-white">
      <Header />
      <main className="flex-1">
        {/* key: un error en una página no queda pegado al navegar a otra, y cada página entra con su fundido */}
        <ErrorTienda key={pathname}>
          <Fundido>
            <Suspense fallback={<Cargando />}>
              <Outlet />
            </Suspense>
          </Fundido>
        </ErrorTienda>
      </main>
      <Footer />
    </div>
  )
}
