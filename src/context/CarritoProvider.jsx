import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { fotosDeVariante, getProductos } from '../services/productos.js'
import { CarritoContext, claveLinea } from './carrito.js'

const STORAGE_KEY = 'bellissima:carrito:v1'
const MAX_CANTIDAD = 99

const limitar = (n) => Math.max(1, Math.min(MAX_CANTIDAD, Math.floor(n) || 1))

// Línea guardada: { clave, slug, nombre, variante, imagen, precio, cantidad, sinStock? }
function leerGuardado() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(data)) return []
    return data
      .filter((l) => l && typeof l.slug === 'string' && Number.isFinite(l.precio) && l.cantidad > 0)
      .map((l) => ({ ...l, clave: claveLinea(l.slug, l.variante), cantidad: limitar(l.cantidad) }))
  } catch {
    return []
  }
}

function reducer(lineas, accion) {
  switch (accion.tipo) {
    case 'agregar': {
      const { producto, variante = null, cantidad = 1 } = accion
      // Sin stock o sin precio ("Consultar precio") no se puede pedir desde el carrito
      if (!producto.stock || producto.precio == null) return lineas
      const clave = claveLinea(producto.slug, variante)
      if (lineas.some((l) => l.clave === clave)) {
        return lineas.map((l) => (l.clave === clave ? { ...l, cantidad: limitar(l.cantidad + cantidad) } : l))
      }
      return [
        ...lineas,
        {
          clave,
          slug: producto.slug,
          nombre: producto.nombre,
          variante,
          // Miniatura: la foto de la variante elegida, si tiene
          imagen: fotosDeVariante(producto, variante).imagenChica,
          precio: producto.precio,
          cantidad: limitar(cantidad),
        },
      ]
    }
    case 'cantidad':
      return lineas.map((l) => (l.clave === accion.clave ? { ...l, cantidad: limitar(accion.cantidad) } : l))
    case 'quitar':
      return lineas.filter((l) => l.clave !== accion.clave)
    case 'vaciar':
      return []
    case 'sincronizar': {
      // Al abrir la página: precio, nombre y foto al día con los productos. Si un producto ya no existe (o
      // pasó a "Consultar precio") se saca; si se quedó sin stock (o ya no tiene la variante elegida) queda
      // marcado y no va en el pedido.
      const porSlug = new Map(accion.productos.map((p) => [p.slug, p]))
      return lineas.flatMap((l) => {
        const p = porSlug.get(l.slug)
        if (!p || p.precio == null) return []
        const varianteValida = !l.variante || p.variantes.includes(l.variante)
        return [{ ...l, nombre: p.nombre, precio: p.precio, imagen: fotosDeVariante(p, l.variante).imagenChica, sinStock: !p.stock || !varianteValida }]
      })
    }
    default:
      return lineas
  }
}

export default function CarritoProvider({ children }) {
  const [lineas, dispatch] = useReducer(reducer, undefined, leerGuardado)
  const [abierto, setAbierto] = useState(false)
  const [sincronizado, setSincronizado] = useState(false)
  const hayLineas = lineas.length > 0

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lineas))
    } catch {
      /* modo privado o almacenamiento lleno: el carrito sigue andando en memoria */
    }
  }, [lineas])

  // Una vez por visita y solo si hay algo guardado (con el carrito vacío la landing no pide los productos)
  useEffect(() => {
    if (sincronizado || !hayLineas) return
    let vigente = true
    getProductos({ incluirSinStock: true })
      .then((productos) => {
        if (!vigente) return
        dispatch({ tipo: 'sincronizar', productos })
        setSincronizado(true)
      })
      .catch(() => {
        /* sin productos: queda lo guardado */
      })
    return () => {
      vigente = false
    }
  }, [hayLineas, sincronizado])

  const abrir = useCallback(() => setAbierto(true), [])
  const cerrar = useCallback(() => setAbierto(false), [])

  // El panel se cierra al cambiar de página (también con "atrás"). Va acá y no en el panel: el panel se
  // monta recién la primera vez que se abre, y ahí no tiene que cerrarse solo.
  const { pathname } = useLocation()
  const rutaAnterior = useRef(pathname)
  useEffect(() => {
    if (rutaAnterior.current === pathname) return
    rutaAnterior.current = pathname
    cerrar()
  }, [pathname, cerrar])
  const agregar = useCallback((producto, variante = null, cantidad = 1, { abrirPanel = false } = {}) => {
    dispatch({ tipo: 'agregar', producto, variante, cantidad })
    if (abrirPanel) setAbierto(true)
  }, [])
  const setCantidad = useCallback((clave, cantidad) => dispatch({ tipo: 'cantidad', clave, cantidad }), [])
  const quitar = useCallback((clave) => dispatch({ tipo: 'quitar', clave }), [])
  const vaciar = useCallback(() => dispatch({ tipo: 'vaciar' }), [])

  const value = useMemo(() => {
    const cantidadTotal = lineas.reduce((suma, l) => suma + l.cantidad, 0)
    // Lo que se quedó sin stock no suma (tampoco va en el pedido)
    const total = lineas.reduce((suma, l) => (l.sinStock ? suma : suma + l.cantidad * l.precio), 0)
    return { lineas, cantidadTotal, total, abierto, abrir, cerrar, agregar, setCantidad, quitar, vaciar }
  }, [lineas, abierto, abrir, cerrar, agregar, setCantidad, quitar, vaciar])

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>
}
