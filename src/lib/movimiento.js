// Un solo sistema de animación:
// - motion (librería "motion"): todo lo que entra o sale, lo que depende del scroll o de estar en pantalla,
//   las cascadas, los resortes y lo imperativo (vuelo al carrito, barra del autoplay).
// - CSS: solo hover, tap y foco; abrir/cerrar por clase (menú, acordeones); loops decorativos; y la entrada
//   de la primera pantalla (hero, formulario, encabezado de la tienda, página de producto), que no puede
//   esperar a que bajen las funciones de motion.
// Siempre transform/opacity. Movimiento reducido = menos movimiento, no cero (ver index.css y App).

/** Curva de salida suave: la misma que --ease-soft de index.css. */
export const EASE = [0.22, 1, 0.36, 1]

/** Con un leve rebote al final: la misma que --ease-spring de index.css (pops, burbujas, tildes). */
export const EASE_SALTO = [0.34, 1.56, 0.64, 1]

/** Entrada "pop" de algo chico (tilde, burbuja): de 40 % a tamaño real con un leve rebote. */
export const POP = {
  initial: { opacity: 0, scale: 0.4 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.3, ease: EASE_SALTO },
}

/** Duración base de las entradas (s). */
export const DURACION = 0.6

/** Apariciones al scrollear: una sola vez, apenas el elemento está a menos de un 10 % de entrar. */
export const VIEWPORT = { once: true, margin: '0px 0px 10% 0px' }

/**
 * Funciones de animación de motion (domAnimation, en un archivo aparte) para <LazyMotion>. Se piden después
 * del load y con el navegador libre: no compiten con la foto del hero (LCP). Hasta que llegan, un componente
 * `m` queda en su estado inicial; por eso la primera pantalla entra con CSS.
 */
export function cargarFeatures() {
  return new Promise((resolve) => {
    const pedir = () => import('./motionFeatures.js').then((modulo) => resolve(modulo.default))
    const ocioso = () => ('requestIdleCallback' in window ? requestIdleCallback(pedir, { timeout: 1000 }) : setTimeout(pedir, 200))
    if (document.readyState === 'complete') ocioso()
    else window.addEventListener('load', ocioso, { once: true })
  })
}
