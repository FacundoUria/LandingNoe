import { animate } from 'motion/mini'

// Un solo sistema de animación:
// - motion (librería "motion"), con su API imperativa: animate() de motion/mini (Web Animations: corre en
//   el compositor, fuera del hilo principal) + inView. Todo lo que entra o sale, lo que depende del scroll o
//   de estar en pantalla, las cascadas, los rebotes y lo imperativo (vuelo al carrito, barra del autoplay).
//   No se usan los componentes `m`/<motion.div>: sumaban ~20 KB al arranque y atrasaban el LCP.
// - CSS: solo hover, tap y foco; abrir/cerrar por clase (menú, acordeones); loops decorativos; y la entrada
//   de la primera pantalla (hero, formulario, encabezado de la tienda, página de producto), que arranca con
//   la primera pintura.
// Siempre transform/opacity. Movimiento reducido = menos movimiento, no cero: quedan los fundidos.

/** Curva de salida suave: la misma que --ease-soft de index.css. */
export const EASE = [0.22, 1, 0.36, 1]

/** Con un leve rebote al final: la misma que --ease-spring de index.css (pops, burbujas, tildes). */
export const EASE_SALTO = [0.34, 1.56, 0.64, 1]

/** Duración base de las entradas (s). */
export const DURACION = 0.6

/** Apariciones al scrollear: arrancan apenas el elemento está a menos de un 10 % de entrar. */
export const MARGEN_APARICION = '0px 0px 10% 0px'

export const menosMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Estilo de render de algo que va a aparecer subiendo `y` px (motion lo lleva a su lugar al animar). */
export const antesDeAparecer = (y) => (menosMovimiento() ? { opacity: 0 } : { opacity: 0, transform: `translateY(${y}px)` })

/** Aparición: sube `y` px y se funde. Con movimiento reducido, solo el fundido. delay en segundos. */
export function aparecer(el, { y = 20, delay = 0, duracion = DURACION } = {}) {
  const keyframes = { opacity: [0, 1] }
  if (!menosMovimiento()) keyframes.transform = [`translateY(${y}px)`, 'none']
  return animate(el, keyframes, { duration: duracion, delay, ease: EASE })
}

/** "Pop" de algo chico (tilde, burbuja, cartel): crece desde `desde` con un leve rebote. Reducido: fundido. */
export function pop(el, { desde = 0.4, delay = 0, duracion = 0.3 } = {}) {
  const keyframes = { opacity: [0, 1] }
  if (!menosMovimiento()) keyframes.transform = [`scale(${desde})`, 'none']
  return animate(el, keyframes, { duration: duracion, delay, ease: EASE_SALTO })
}
