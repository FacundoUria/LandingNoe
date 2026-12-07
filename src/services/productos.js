// Única puerta de entrada a los productos de la tienda. Toda la app los lee con estas funciones.
//
// Hoy leen src/data/productos.js (en un archivo aparte que se descarga recién cuando hace falta:
// la landing no lo carga). Para pasar a Supabase se cambia solo leerTodos(): las funciones ya son
// async y devuelven siempre la misma forma de producto (ver normalizar).
import { slugificar } from '../lib/texto.js'

/**
 * Forma de producto que reciben los componentes:
 * { slug, nombre, categoria, categoriaSlug, precio, descripcion, imagen, variantes: string[], stock, destacado }
 */
function normalizar(p) {
  return {
    slug: String(p.slug),
    nombre: String(p.nombre ?? '').trim(),
    categoria: String(p.categoria ?? '').trim(),
    categoriaSlug: slugificar(p.categoria ?? ''),
    precio: Number(p.precio) || 0,
    descripcion: String(p.descripcion ?? '').trim(),
    imagen: p.imagen || null,
    variantes: (p.variantes ?? []).map((v) => String(v).trim()).filter(Boolean),
    // Si falta el dato, cuenta como que hay stock
    stock: p.stock !== false,
    destacado: p.destacado === true,
  }
}

// Los productos de muestra (ejemplo: true) solo existen en desarrollo: en el sitio publicado (build de
// producción) no aparecen en la tienda, su página da "no encontrado" y se sacan de los carritos guardados.
const mostrarEjemplos = !import.meta.env.PROD

async function leerTodos() {
  const { PRODUCTOS } = await import('../data/productos.js')
  return PRODUCTOS.filter((p) => mostrarEjemplos || p.ejemplo !== true).map(normalizar)
}

/**
 * Productos con stock (los que se ven en /tienda): destacados primero y después en el orden del archivo.
 * Con { incluirSinStock: true } vienen también los agotados (lo usa el carrito para marcarlos).
 */
export async function getProductos({ incluirSinStock = false } = {}) {
  const todos = await leerTodos()
  const lista = incluirSinStock ? todos : todos.filter((p) => p.stock)
  return [...lista.filter((p) => p.destacado), ...lista.filter((p) => !p.destacado)]
}

/** Un producto por su slug, con o sin stock (su página muestra "Sin stock por ahora"). null si no existe. */
export async function getProducto(slug) {
  const todos = await leerTodos()
  return todos.find((p) => p.slug === slug) ?? null
}

/** Categorías con al menos un producto con stock, en el orden en que aparecen: [{ slug, nombre, cantidad }] */
export async function getCategorias() {
  const todos = await leerTodos()
  const categorias = new Map()
  for (const p of todos) {
    if (!p.stock || !p.categoriaSlug) continue
    const actual = categorias.get(p.categoriaSlug)
    if (actual) actual.cantidad += 1
    else categorias.set(p.categoriaSlug, { slug: p.categoriaSlug, nombre: p.categoria, cantidad: 1 })
  }
  return [...categorias.values()]
}
