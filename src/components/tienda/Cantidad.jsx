import Icono from './Icono.jsx'

// Selector de cantidad: − número +
export default function Cantidad({ valor, onChange, min = 1, max = 99, chico = false, etiqueta = 'Cantidad' }) {
  const boton = `flex items-center justify-center rounded-full text-slate-700 transition duration-200 hover:bg-arbell-light hover:text-arbell-blue active:scale-90 disabled:opacity-30 disabled:pointer-events-none ${
    chico ? 'w-8 h-8' : 'w-10 h-10'
  }`
  return (
    <div
      role="group"
      aria-label={etiqueta}
      className={`inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-white ${chico ? 'p-0.5' : 'p-1'}`}
    >
      <button type="button" className={boton} onClick={() => onChange(valor - 1)} disabled={valor <= min} aria-label="Restar uno">
        <Icono nombre="menos" className={chico ? 'w-4 h-4' : 'w-[18px] h-[18px]'} />
      </button>
      <span aria-live="polite" className={`text-center font-bold tabular-nums text-slate-800 ${chico ? 'w-6 text-sm' : 'w-8'}`}>
        {valor}
      </span>
      <button type="button" className={boton} onClick={() => onChange(valor + 1)} disabled={valor >= max} aria-label="Sumar uno">
        <Icono nombre="mas" className={chico ? 'w-4 h-4' : 'w-[18px] h-[18px]'} />
      </button>
    </div>
  )
}
