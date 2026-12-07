import { useState } from 'react'
import Doodle from '../Doodle.jsx'

// Cómo se pide cada foto:
// - 'diferida' (por defecto): tarjetas de la grilla y relacionados, se piden al acercarse a la pantalla
// - 'normal': miniaturas del carrito, listas para cuando se abre el panel
// - 'prioridad': la foto grande de /producto/:slug, lo primero que se ve
const CARGA = {
  diferida: { loading: 'lazy', decoding: 'async' },
  normal: { decoding: 'async' },
  prioridad: { fetchPriority: 'high' },
}

// Foto de un producto (public/img/productos/*.webp). Sin foto, o si no carga, muestra un destello
// dibujado a mano sobre el celeste de la marca.
export default function FotoProducto({ src, alt = '', className = '', carga = 'diferida' }) {
  // Guarda la foto que falló (y no un sí/no): si cambia el producto, la nueva se vuelve a intentar
  const [fallida, setFallida] = useState(null)

  if (!src || fallida === src) {
    return (
      <div
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        className="flex size-full items-center justify-center bg-linear-to-br from-white to-arbell-light"
      >
        <Doodle type="sparkle" className="w-1/4 h-1/4 text-arbell-blue/40" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      {...CARGA[carga]}
      width="800"
      height="800"
      onError={() => setFallida(src)}
      className={`size-full object-contain ${className}`}
    />
  )
}
