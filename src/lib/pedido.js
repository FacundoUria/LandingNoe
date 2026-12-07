// Pedido por WhatsApp: no hay pago online. El mensaje llega al WhatsApp de config.js y desde ahí se
// coordinan pago y entrega.
import { whatsappUrl } from '../config.js'
import { TIENDA } from '../content.js'
import { formatPrecio } from './texto.js'

const { mensaje: M } = TIENDA

/**
 * Mensaje con el detalle ordenado: por cada producto, su variante, cantidad y subtotal; al final el total.
 * Lo que se quedó sin stock no va. *texto* sale en negrita en WhatsApp.
 */
export function armarMensajePedido(lineas) {
  const validas = lineas.filter((l) => !l.sinStock)
  const items = validas.map((l, i) =>
    [
      `${i + 1}. *${l.nombre}*`,
      l.variante && `   ${M.variante}: ${l.variante}`,
      `   ${M.cantidad}: ${l.cantidad} × ${formatPrecio(l.precio)}`,
      `   ${M.subtotal}: ${formatPrecio(l.cantidad * l.precio)}`,
    ]
      .filter(Boolean)
      .join('\n'),
  )
  const total = validas.reduce((suma, l) => suma + l.cantidad * l.precio, 0)
  return [M.saludo, '', items.join('\n\n'), '', `*${M.total}: ${formatPrecio(total)}*`, '', M.cierre].join('\n')
}

/** Link de wa.me con el pedido ya escrito. */
export const linkPedido = (lineas) => whatsappUrl(armarMensajePedido(lineas))

/** Productos sin precio: consulta por WhatsApp con el nombre del producto. */
export const linkConsultaPrecio = (producto) => whatsappUrl(`¡Hola! Quería consultar el precio de ${producto.nombre}.`)
