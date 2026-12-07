// scroll() de motion, pero bajado con el primer scroll y no con la página: así no suma al JS que se ejecuta
// antes de que aparezca la foto del hero (el LCP de la landing). Antes del primer scroll no hay nada que
// seguir: el header, "Cómo empezar" y el botón de WhatsApp arrancan con el estado de window.scrollY.
let pedido = null

function cargarScroll() {
  pedido ??= import('./scrollMotion.js').then(
    (modulo) => modulo.scroll,
    (error) => {
      pedido = null
      throw error
    },
  )
  return pedido
}

/** Igual que scroll(callback, opciones) de motion. Devuelve la función para dejar de seguir. */
export function scrollDiferido(callback, opciones) {
  let dejar = null
  let vigente = true

  function empezar() {
    window.removeEventListener('scroll', empezar)
    cargarScroll().then(
      (scroll) => {
        if (!vigente) return
        dejar = scroll(callback, opciones)
        // motion avisa enseguida solo a la primera suscripción: un scroll sintético pone al día a las demás
        requestAnimationFrame(() => window.dispatchEvent(new Event('scroll')))
      },
      () => {
        /* sin conexión: se vuelve a intentar con el próximo scroll */
        if (vigente) window.addEventListener('scroll', empezar, { passive: true })
      },
    )
  }

  if (pedido || window.scrollY > 0) empezar()
  else window.addEventListener('scroll', empezar, { passive: true })

  return () => {
    vigente = false
    window.removeEventListener('scroll', empezar)
    dejar?.()
  }
}
