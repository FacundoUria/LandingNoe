import { lazy, useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { LazyMotion, MotionConfig } from 'motion/react'
import CarritoProvider from './context/CarritoProvider.jsx'
import CarritoPanel from './components/tienda/CarritoPanel.jsx'
import TiendaLayout from './components/tienda/TiendaLayout.jsx'
import { cargarFeatures } from './lib/movimiento.js'
import Landing from './pages/Landing.jsx'

// Las páginas de la tienda van en archivos aparte: la landing no las descarga
const Tienda = lazy(() => import('./pages/Tienda.jsx'))
const Producto = lazy(() => import('./pages/Producto.jsx'))
const NoEncontrado = lazy(() => import('./pages/NoEncontrado.jsx'))

// Al cambiar de página se vuelve arriba (no con "atrás"/"adelante" ni al ir a una sección "/#...")
function ScrollArriba() {
  const { pathname, hash } = useLocation()
  const tipo = useNavigationType()
  const anterior = useRef(pathname)

  useEffect(() => {
    if (anterior.current === pathname) return
    anterior.current = pathname
    if (tipo !== 'POP' && !hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, tipo])

  return null
}

export default function App() {
  return (
    // useTransitions={false}: la URL se actualiza al instante (el buscador de la tienda escribe en ?buscar=)
    <BrowserRouter useTransitions={false}>
      {/* strict: solo componentes `m` (livianos); sus funciones de animación bajan aparte (cargarFeatures).
          reducedMotion "user": con movimiento reducido, motion no desplaza ni escala; los fundidos quedan. */}
      <LazyMotion features={cargarFeatures} strict>
        <MotionConfig reducedMotion="user">
          <CarritoProvider>
            <ScrollArriba />
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route element={<TiendaLayout />}>
                <Route path="/tienda" element={<Tienda />} />
                <Route path="/producto/:slug" element={<Producto />} />
                <Route path="*" element={<NoEncontrado />} />
              </Route>
            </Routes>
            <CarritoPanel />
          </CarritoProvider>
        </MotionConfig>
      </LazyMotion>
    </BrowserRouter>
  )
}
