import { TIENDA } from '../../content.js'

// "Precio de referencia · se confirma por WhatsApp", debajo de cada precio
export default function NotaPrecio({ className = '' }) {
  return <p className={`text-[11px] leading-snug text-slate-500 ${className}`}>{TIENDA.notaPrecio}</p>
}
