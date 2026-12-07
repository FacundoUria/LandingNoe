// El panel del carrito va en un archivo aparte: baja la primera vez que se abre, o antes si se lo pide
// (navegador libre, mouse sobre la bolsa, página de un producto) para que abra sin espera.
// No usa lazy() + Suspense: React frena 300 ms cada Suspense que se revela, y el panel tardaría eso en
// aparecer aunque ya estuviera bajado. Acá, si ya bajó, se monta en el mismo clic.
import { createElement } from 'react'

let panel = null
let pedido = null

/** Promesa con el componente del panel (pide el archivo una sola vez; si falla, se puede reintentar). */
export function cargarCarritoPanel() {
  pedido ??= import('./CarritoPanel.jsx').then(
    (modulo) => (panel = modulo.default),
    (error) => {
      pedido = null
      throw error
    },
  )
  return pedido
}

/** ¿Ya bajó el panel? */
export const carritoPanelListo = () => panel !== null

/** El panel ya bajado (componente fijo: se puede usar en JSX sin recrearlo en cada render). */
export function CarritoPanel() {
  return panel ? createElement(panel) : null
}

export function precargarCarritoPanel() {
  cargarCarritoPanel().catch(() => {
    /* sin conexión: se vuelve a intentar al abrirlo */
  })
}
