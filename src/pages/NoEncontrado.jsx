import { Link } from 'react-router'
import { TIENDA } from '../content.js'
import Doodle from '../components/Doodle.jsx'
import { useSeo } from '../hooks/useSeo.js'

const { noEncontrado: N } = TIENDA

/** Ruta inexistente, o /producto/<slug> que no existe (tipo="producto"). */
export default function NoEncontrado({ tipo = 'pagina' }) {
  const titulo = tipo === 'producto' ? N.producto : N.pagina
  useSeo({ titulo, noindex: true })

  return (
    <div className="page-container flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <Doodle type="spiral" className="w-16 h-16 text-arbell-blue/60" />
      <h1 className="mt-4 text-2xl sm:text-3xl font-black tracking-tight text-arbell-navy">{titulo}</h1>
      <p className="mt-2 max-w-sm text-slate-600">{N.texto}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/tienda"
          className="rounded-xl bg-arbell-blue px-6 py-3 text-sm font-bold text-white shadow-lg shadow-arbell-blue/25 transition duration-200 hover:-translate-y-0.5 hover:bg-[#006bb4] active:scale-[0.96]"
        >
          {N.tienda}
        </Link>
        <Link
          to="/"
          className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 transition duration-200 hover:border-arbell-blue/40 hover:text-arbell-blue active:scale-[0.96]"
        >
          {N.inicio}
        </Link>
      </div>
    </div>
  )
}
