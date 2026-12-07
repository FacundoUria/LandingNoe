import { lazy, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigationType } from 'react-router'
import { useCarrito } from './context/carrito.js'
import CarritoProvider from './context/CarritoProvider.jsx'
import { CarritoPanel, cargarCarritoPanel, carritoPanelListo } from './components/tienda/cargarCarritoPanel.js'
import TiendaLayout from './components/tienda/TiendaLayout.jsx'
import Landing from './pages/Landing.jsx'

// Las páginas de la tienda van en archivos aparte: la landing no las descarga
const Tienda = lazy(() => import('./pages/Tienda.jsx'))
const Producto = lazy(() => import('./pages/Producto.jsx'))
const NoEncontrado = lazy(() => import('./pages/NoEncontrado.jsx'))

// El panel del carrito se monta la primera vez que se abre y después queda montado (entra y sale animado)
function CarritoDiferido() {
  const { abierto, cerrar } = useCarrito()
  const [pedido, setPedido] = useState(abierto)
  const [, setCargado] = useState(false)
  if (abierto && !pedido) setPedido(true)
  const listo = carritoPanelListo()

  // Se abrió antes de que el panel bajara: se lo pide y se muestra cuando llega. Si no baja (sin
  // conexión), el carrito queda cerrado y el próximo clic en la bolsa vuelve a intentar.
  useEffect(() => {
    if (!abierto || listo) return
    let vigente = true
    cargarCarritoPanel().then(
      () => vigente && setCargado(true),
      () => vigente && cerrar(),
    )
    return () => {
      vigente = false
    }
  }, [abierto, listo, cerrar])

  return pedido && listo ? <CarritoPanel /> : null
}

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
        <CarritoDiferido />
      </CarritoProvider>
    </BrowserRouter>
  )
}
