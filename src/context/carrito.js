import { createContext, useContext } from 'react'

export const CarritoContext = createContext(null)

/** Cada línea del carrito es un producto + su variante: la clave las distingue. */
export const claveLinea = (slug, variante) => `${slug}::${variante ?? ''}`

/**
 * Estado y acciones del carrito (ver CarritoProvider):
 * { lineas, cantidadTotal, total, abierto, abrir, cerrar, agregar, setCantidad, quitar, vaciar }
 */
export function useCarrito() {
  const ctx = useContext(CarritoContext)
  if (!ctx) throw new Error('useCarrito tiene que usarse dentro de <CarritoProvider>')
  return ctx
}
