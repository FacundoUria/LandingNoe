import { useEffect } from 'react'

const SUFIJO = ' | Distribuidora Bellissima'

// Título y descripción de la landing (los de index.html), para volver a ellos al regresar a "/"
const metaDescripcion = () => document.head.querySelector('meta[name="description"]')
const INICIAL = {
  titulo: document.title,
  descripcion: metaDescripcion()?.getAttribute('content') ?? '',
}

function marcarNoIndex(activo) {
  let meta = document.head.querySelector('meta[name="robots"]')
  if (!activo) {
    meta?.remove()
    return
  }
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('name', 'robots')
    document.head.appendChild(meta)
  }
  meta.setAttribute('content', 'noindex')
}

/**
 * Título de la pestaña y meta description de la página actual. Sin título vuelve a los de la landing.
 * noindex: para las páginas "no encontrado" (que Google no las guarde).
 */
export function useSeo({ titulo, descripcion, noindex = false } = {}) {
  useEffect(() => {
    document.title = titulo ? `${titulo}${SUFIJO}` : INICIAL.titulo
    metaDescripcion()?.setAttribute('content', descripcion || INICIAL.descripcion)
    marcarNoIndex(noindex)
  }, [titulo, descripcion, noindex])
}

/** Recorta un texto para la meta description (~155 caracteres) sin cortar palabras. */
export function recortar(texto, largo = 155) {
  const limpio = texto.replace(/\s+/g, ' ').trim()
  if (limpio.length <= largo) return limpio
  return `${limpio.slice(0, largo).replace(/\s+\S*$/, '')}…`
}
