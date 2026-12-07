import { STORE_URL, whatsappUrl } from '../../config.js'
import { TIENDA } from '../../content.js'
import Doodle from '../Doodle.jsx'

const { masProductos: M } = TIENDA

/**
 * "¿No encontrás lo que buscás? Mirá el catálogo completo o consultanos por WhatsApp".
 * El catálogo es el de Mi Arbell (config.js), en otra pestaña. mensaje: texto para WhatsApp (ej. lo buscado).
 * Con enCaja: card propia (al final de la grilla); sin ella, solo el texto (dentro de otra card).
 */
export default function MasProductos({ mensaje, enCaja = false, className = '' }) {
  const contenido = (
    <>
      {/* En una caja ancha (1 producto en desktop) el texto crece para no quedar perdido */}
      <p className="text-sm sm:text-base @lg:text-2xl font-bold @lg:font-black tracking-tight text-arbell-navy text-balance">
        {M.pregunta}
      </p>
      {/* Texto corrido (no flex): en una caja angosta corta como un párrafo. El "o" va pegado a
          "consultanos" (espacio que no corta) para que no quede solo al final de un renglón. */}
      <p className="mt-2 @lg:mt-3 text-sm @lg:text-base leading-relaxed text-balance">
        <a
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm font-bold text-arbell-blue underline-offset-4 hover:text-arbell-dark hover:underline"
        >
          {M.catalogo}
          <svg
            className="ml-1 inline-block w-3.5 h-3.5 -mt-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
          </svg>
          <span className="sr-only"> (se abre en otra pestaña)</span>
        </a>{' '}
        <span className="text-slate-500">{M.o}</span>
        {' '}
        <a
          href={whatsappUrl(mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm font-semibold text-emerald-700 underline-offset-4 hover:text-emerald-800 hover:underline"
        >
          {M.whatsapp}
        </a>
      </p>
    </>
  )

  if (!enCaja) return <div className={`text-center ${className}`}>{contenido}</div>

  return (
    <div
      className={`@container relative flex flex-col items-center justify-center rounded-2xl border border-dashed border-arbell-blue/25 bg-arbell-soft px-4 py-6 sm:px-5 text-center ${className}`}
    >
      <Doodle type="sparkle" className="absolute right-3 top-3 w-6 h-6 @lg:w-9 @lg:h-9 text-amber-400" />
      <Doodle type="heart" className="absolute bottom-4 left-5 hidden @lg:block w-8 h-8 -rotate-12 text-arbell-blue/30" />
      {contenido}
    </div>
  )
}
