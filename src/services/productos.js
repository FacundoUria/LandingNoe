// Única puerta de entrada a los productos de la tienda. Toda la app los lee con estas funciones.
//
// Hoy leen src/data/productos.js (en un archivo aparte que se descarga recién cuando hace falta:
// la landing no lo carga). Para pasar a Supabase se cambia solo leerTodos(): las funciones ya son
// async y devuelven siempre la misma forma de producto (ver normalizar).
import { slugificar } from '../lib/texto.js'

const texto = (valor) => String(valor ?? '').trim()

// Sin precio (null, vacío o 0): null, que se muestra "Consultar precio" y no se puede agregar al carrito
function leerPrecio(valor) {
  if (valor == null || valor === '') return null
  const precio = Number(valor)
  return Number.isFinite(precio) && precio > 0 ? precio : null
}

// Notas olfativas: { salida, corazon, fondo } con las que tengan texto, o null si no hay ninguna
function leerNotas(notas) {
  if (!notas) return null
  const limpias = { salida: texto(notas.salida), corazon: texto(notas.corazon), fondo: texto(notas.fondo) }
  return limpias.salida || limpias.corazon || limpias.fondo ? limpias : null
}

// Variantes: cada una es un texto ('Rosa') o { nombre, imagen, imagenChica } si tiene foto propia.
// Devuelve los nombres y las fotos por nombre: { nombres: string[], fotos: { [nombre]: { imagen, imagenChica } } }
function leerVariantes(variantes = []) {
  const nombres = []
  const fotos = {}
  for (const v of variantes) {
    const nombre = texto(typeof v === 'string' ? v : v?.nombre)
    if (!nombre) continue
    nombres.push(nombre)
    if (typeof v === 'object' && v.imagen) fotos[nombre] = { imagen: v.imagen, imagenChica: v.imagenChica || v.imagen }
  }
  return { nombres, fotos }
}

// Componentes: [{ nombre, descripcion }] con nombre; los que no tienen nombre se descartan
function leerComponentes(componentes = []) {
  return componentes
    .map((c) => ({ nombre: texto(c?.nombre), descripcion: texto(c?.descripcion) }))
    .filter((c) => c.nombre)
}

/**
 * Forma de producto que reciben los componentes:
 * { slug, nombre, categoria, categoriaSlug, linea, lineaSlug, etiqueta, precio (número o null), presentacion,
 *   familia, inspiradaEn, descripcion, destacados: string[], notas ({ salida, corazon, fondo } o null),
 *   componentes: [{ nombre, descripcion }], imagen, imagenChica, variantes: string[], fotosVariantes: { [variante]: { imagen, imagenChica } },
 *   stock, destacado }
 * Los textos opcionales que faltan llegan como ''.
 */
function normalizar(p) {
  const variantes = leerVariantes(p.variantes)
  return {
    slug: String(p.slug),
    nombre: texto(p.nombre),
    categoria: texto(p.categoria),
    categoriaSlug: slugificar(p.categoria ?? ''),
    linea: texto(p.linea),
    lineaSlug: slugificar(p.linea ?? ''),
    etiqueta: texto(p.etiqueta),
    precio: leerPrecio(p.precio),
    presentacion: texto(p.presentacion),
    familia: texto(p.familia),
    inspiradaEn: texto(p.inspiradaEn),
    descripcion: texto(p.descripcion),
    destacados: (p.destacados ?? []).map(texto).filter(Boolean),
    notas: leerNotas(p.notas),
    componentes: leerComponentes(p.componentes),
    imagen: p.imagen || null,
    // Para la tarjeta y el carrito; si no hay versión chica, la grande
    imagenChica: p.imagenChica || p.imagen || null,
    variantes: variantes.nombres,
    fotosVariantes: variantes.fotos,
    // Si falta el dato, cuenta como que hay stock
    stock: p.stock !== false,
    destacado: p.destacado === true,
  }
}

/** Fotos del producto con la variante elegida: las de la variante si tiene, si no las del producto. */
export function fotosDeVariante(producto, variante) {
  return producto.fotosVariantes?.[variante] ?? { imagen: producto.imagen, imagenChica: producto.imagenChica }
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

/**
 * Categorías con al menos un producto con stock, en el orden en que aparecen, cada una con sus líneas
 * (también en orden de aparición): [{ slug, nombre, cantidad, lineas: [{ slug, nombre, cantidad }] }]
 */
export async function getCategorias() {
  const todos = await leerTodos()
  const categorias = new Map()
  for (const p of todos) {
    if (!p.stock || !p.categoriaSlug) continue
    let categoria = categorias.get(p.categoriaSlug)
    if (!categoria) {
      categoria = { slug: p.categoriaSlug, nombre: p.categoria, cantidad: 0, lineas: new Map() }
      categorias.set(p.categoriaSlug, categoria)
    }
    categoria.cantidad += 1
    if (!p.lineaSlug) continue
    const linea = categoria.lineas.get(p.lineaSlug)
    if (linea) linea.cantidad += 1
    else categoria.lineas.set(p.lineaSlug, { slug: p.lineaSlug, nombre: p.linea, cantidad: 1 })
  }
  return [...categorias.values()].map((c) => ({ ...c, lineas: [...c.lineas.values()] }))
}
