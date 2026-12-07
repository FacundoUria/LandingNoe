import { animate } from 'motion/mini'
import { menosMovimiento } from './movimiento.js'

const LADO_MAX = 140
const DURACION = 0.75

// La bolsa del header que está a la vista (hay una para desktop y otra para mobile)
const bolsaVisible = () => [...document.querySelectorAll('[data-carrito-destino]')].find((el) => el.getClientRects().length > 0)

/**
 * Vuelo al carrito: una copia de la foto sale de `desde` y viaja en arco hasta la bolsa del header,
 * achicándose. Avisa al header para que se muestre ('bellissima:mostrar-header') y apunta a donde va a
 * quedar la bolsa cuando el header termine de volver.
 * Devuelve una promesa que se cumple al aterrizar, o enseguida si no hay vuelo (movimiento reducido, sin
 * foto o sin bolsa a la vista): quien llama agrega el producto ahí, y el número de la bolsa salta al llegar.
 */
export function volarAlCarrito(desde, imagen) {
  const bolsa = bolsaVisible()
  if (!desde || !imagen || !bolsa || menosMovimiento()) return Promise.resolve()
  window.dispatchEvent(new CustomEvent('bellissima:mostrar-header', { detail: { ms: 1800 } }))

  const origen = desde.getBoundingClientRect()
  const lado = Math.min(LADO_MAX, origen.width, origen.height)
  const x0 = origen.left + (origen.width - lado) / 2
  const y0 = origen.top + (origen.height - lado) / 2

  // La barra del header puede estar escondida o a medio camino: su lugar final es 0, o -8 px si está compacta
  const barra = bolsa.closest('header')?.firstElementChild
  const ajuste = barra ? (window.scrollY > 8 ? -8 : 0) - barra.getBoundingClientRect().top : 0
  const b = bolsa.getBoundingClientRect()
  const dx = b.left + b.width / 2 - (x0 + lado / 2)
  const dy = b.top + ajuste + b.height / 2 - (y0 + lado / 2)

  // Dos capas: la de afuera va en X rápido al principio y la de adentro en Y lento al principio → arco
  const enX = document.createElement('div')
  enX.setAttribute('aria-hidden', 'true')
  enX.style.cssText = `position:fixed;left:${x0}px;top:${y0}px;width:${lado}px;height:${lado}px;z-index:70;pointer-events:none`
  const enY = document.createElement('div')
  enY.style.cssText = 'width:100%;height:100%'
  const foto = document.createElement('img')
  foto.src = imagen
  foto.alt = ''
  foto.style.cssText =
    'width:100%;height:100%;object-fit:contain;border-radius:16px;background:#fff;box-shadow:0 12px 28px -8px rgb(0 51 102 / 0.4)'
  enY.append(foto)
  enX.append(enY)
  document.body.append(enX)

  return new Promise((resolve) => {
    let listo = false
    const aterrizar = () => {
      if (listo) return
      listo = true
      enX.remove()
      resolve()
    }
    animate(enX, { transform: ['none', `translateX(${dx}px)`] }, { duration: DURACION, ease: 'easeOut' })
    animate(enY, { transform: ['none', `translateY(${dy}px) scale(0.18)`], opacity: [1, 0.85] }, { duration: DURACION, ease: 'easeIn' }).then(
      aterrizar,
    )
    // Por si la animación no llega a terminar (pestaña en segundo plano)
    setTimeout(aterrizar, DURACION * 1000 + 400)
  })
}
