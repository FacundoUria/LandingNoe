// Ayudas de texto para la tienda: búsqueda sin tildes, slugs y precios.

/** Minúsculas y sin tildes ("Té" → "te"), para comparar búsquedas. */
export const normalizar = (texto = '') =>
  String(texto)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()

/** "Suplementos & Té" → "suplementos-te" (para ?cat= en la URL). */
export const slugificar = (texto = '') =>
  normalizar(texto)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const ars = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** 15000 → "$ 15.000" */
export const formatPrecio = (n) => ars.format(n)

/** plural(1, 'producto', 'productos') → "1 producto" */
export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`

/**
 * ¿El producto tiene todas las palabras buscadas? (nombre, categoría, línea, etiqueta, presentación,
 * familia, "inspirada en", descripción, destacados, notas, componentes y variantes)
 */
export function coincideBusqueda(producto, busqueda) {
  const palabras = normalizar(busqueda).split(/\s+/).filter(Boolean)
  if (!palabras.length) return true
  const { salida = '', corazon = '', fondo = '' } = producto.notas ?? {}
  const texto = normalizar(
    [
      producto.nombre,
      producto.categoria,
      producto.linea,
      producto.etiqueta,
      producto.presentacion,
      producto.familia,
      producto.inspiradaEn,
      producto.descripcion,
      ...producto.destacados,
      salida,
      corazon,
      fondo,
      ...producto.componentes.flatMap((c) => [c.nombre, c.descripcion]),
      ...producto.variantes,
    ].join(' '),
  )
  return palabras.every((palabra) => texto.includes(palabra))
}
