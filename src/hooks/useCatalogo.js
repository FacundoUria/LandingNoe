import { use } from 'react'
import { getCategorias, getProducto, getProductos } from '../services/productos.js'

// Cada consulta al servicio se pide una sola vez por visita y queda guardada: al volver a una página
// se muestra al instante. Los componentes "esperan" con <Suspense> (ver TiendaLayout).
const consultas = new Map()

function consultar(clave, pedir) {
  if (!consultas.has(clave)) {
    const promesa = pedir()
    // Si falla no queda guardada: "Reintentar" la vuelve a pedir
    promesa.catch(() => consultas.delete(clave))
    consultas.set(clave, promesa)
  }
  return consultas.get(clave)
}

/** Para "Reintentar" después de un error: la próxima lectura vuelve a pedir todo. */
export const olvidarConsultas = () => consultas.clear()

/** Productos con stock (destacados primero). */
export const useProductos = () => use(consultar('productos', () => getProductos()))

/** Categorías con productos con stock: [{ slug, nombre, cantidad }] */
export const useCategorias = () => use(consultar('categorias', () => getCategorias()))

/** Un producto (con o sin stock), o null si no existe. */
export const useProducto = (slug) => use(consultar(`producto:${slug}`, () => getProducto(slug)))
