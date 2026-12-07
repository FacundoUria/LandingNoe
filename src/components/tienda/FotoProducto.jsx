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
// dibujado a mano sobre el celeste de la marca. Mientras baja se ve el celeste y al llegar aparece con
// un fundido de 500 ms (menos la foto con prioridad: es el LCP de la página del producto y va sin espera).
export default function FotoProducto({ src, alt = '', className = '', carga = 'diferida' }) {
  // Guarda la foto que falló / la que ya cargó (y no un sí/no): si cambia el producto, empieza de nuevo
  const [fallida, setFallida] = useState(null)
  const [cargada, setCargada] = useState(null)
  const visible = carga === 'prioridad' || cargada === src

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
    <span className={`block size-full transition-colors duration-500 ${visible ? 'bg-transparent' : 'bg-arbell-light/70'}`}>
      <img
        src={src}
        alt={alt}
        {...CARGA[carga]}
        width="800"
        height="800"
        onLoad={() => setCargada(src)}
        onError={() => setFallida(src)}
        className={`size-full object-contain transition-[opacity,scale] duration-500 ease-soft ${visible ? '' : 'opacity-0'} ${className}`}
      />
    </span>
  )
}
