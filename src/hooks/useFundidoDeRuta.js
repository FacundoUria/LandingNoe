import { useEffect, useState } from 'react'

// Se pone en true cuando ya se mostró la primera página
let yaHayPagina = false

/**
 * Fundido corto (180 ms) del contenido al cambiar de página: devuelve la clase 'animate-ruta' si se llegó
 * navegando (también con "atrás") y nada en la primera carga, que entra con sus propias animaciones y no
 * tiene que atrasar el LCP. Se calcula una sola vez: el componente se vuelve a montar en cada página, y
 * los cambios de ?buscar= o ?cat= en la misma página no repiten el fundido.
 */
export function useFundidoDeRuta() {
  const [clase] = useState(() => (yaHayPagina ? 'animate-ruta' : undefined))
  useEffect(() => {
    yaHayPagina = true
  }, [])
  return clase
}
