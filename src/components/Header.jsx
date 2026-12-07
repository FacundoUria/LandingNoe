import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { EVENTO, SECTION_IDS } from '../config.js'
import { NAV } from '../content.js'
import { scrollDiferido } from '../lib/scrollDiferido.js'
import { useCarrito } from '../context/carrito.js'
import { menosMovimiento } from '../lib/movimiento.js'
import BotonCarrito from './tienda/BotonCarrito.jsx'

// "Evento" solo mientras la sección está activa
const SECTION_LINKS = [
  ...(EVENTO.activa ? [{ id: SECTION_IDS.evento, label: NAV.evento }] : []),
  { id: SECTION_IDS.quienesSomos, label: NAV.quienesSomos },
  { id: SECTION_IDS.preguntasFrecuentes, label: NAV.preguntasFrecuentes },
]

function StoreIcon({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const STORE_BUTTON_CLASS =
  'group inline-flex items-center gap-1.5 bg-linear-to-r from-arbell-blue to-sky-500 text-white font-bold rounded-full shadow-sm hover:shadow-md hover:shadow-arbell-blue/30 hover:brightness-110 active:scale-[0.96] transition duration-200'

// Scroll spy: devuelve el id de la sección que cruza la franja central de la pantalla
function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const { id } = entry.target
          setActiveId((current) => (entry.isIntersecting ? id : current === id ? null : current))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [ids])

  return activeId
}

const SECTION_LINK_IDS = SECTION_LINKS.map(({ id }) => id)
const NO_SECTIONS = []

// Link a una sección de la landing: ancla en la misma página, o "/#id" desde la tienda
function SectionLink({ id, onLanding, ...props }) {
  return onLanding ? <a href={`#${id}`} {...props} /> : <Link to={`/#${id}`} {...props} />
}

// Con el scroll (motion): compacto apenas se baja; se esconde al bajar pasados 120 px y vuelve al subir.
// No se esconde con el menú abierto, con movimiento reducido ni durante `ms` después del evento
// 'bellissima:mostrar-header' (lo manda el vuelo al carrito para que la bolsa esté a la vista).
const ESCONDER_DESDE_PX = 120
const UMBRAL_PX = 4

function useHeaderConScroll(menuOpen) {
  const [compacto, setCompacto] = useState(() => window.scrollY > 8)
  const [oculto, setOculto] = useState(false)
  const menuAbierto = useRef(menuOpen)
  const fijoHasta = useRef(0)

  useEffect(() => {
    menuAbierto.current = menuOpen
  }, [menuOpen])

  useEffect(() => {
    let anterior = window.scrollY
    const dejar = scrollDiferido((_, { y }) => {
      const actual = y.current
      setCompacto(actual > 8)
      if (actual < ESCONDER_DESDE_PX) {
        anterior = actual
        setOculto(false)
        return
      }
      const delta = actual - anterior
      if (Math.abs(delta) <= UMBRAL_PX) return
      anterior = actual
      if (delta < 0) setOculto(false)
      else if (!menuAbierto.current && !menosMovimiento() && performance.now() > fijoHasta.current) setOculto(true)
    })

    function mostrar(event) {
      fijoHasta.current = performance.now() + (event.detail?.ms ?? 1800)
      setOculto(false)
    }
    window.addEventListener('bellissima:mostrar-header', mostrar)
    return () => {
      dejar()
      window.removeEventListener('bellissima:mostrar-header', mostrar)
    }
  }, [])

  // Con el teclado: si el foco entra al header escondido, vuelve
  const alEnfocar = () => setOculto(false)

  return { compacto, oculto: oculto && !menuOpen, alEnfocar }
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { compacto, oculto, alEnfocar } = useHeaderConScroll(menuOpen)
  const { pathname } = useLocation()
  const onLanding = pathname === '/'
  // "Tienda" marcada en /tienda y en las páginas de producto
  const onStore = pathname === '/tienda' || pathname.startsWith('/producto/')
  const { cantidadTotal } = useCarrito()
  // En la landing la bolsa aparece solo si ya hay algo en el carrito; en la tienda, siempre
  const showCart = !onLanding || cantidadTotal > 0
  const activeId = useActiveSection(onLanding ? SECTION_LINK_IDS : NO_SECTIONS)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const firstMenuLinkRef = useRef(null)

  // Menú mobile abierto: foco al primer link, cierre con Escape o tocando afuera
  useEffect(() => {
    if (!menuOpen) return

    firstMenuLinkRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  // Links del panel mobile: aparecen escalonados al abrir
  const menuItemClass = (index) => ({
    className: `transition duration-300 ease-soft ${menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1.5'}`,
    style: { transitionDelay: menuOpen ? `${80 + index * 60}ms` : '0ms' },
  })

  // Panel mobile. Landing: secciones (+ Tienda destacada abajo). Tienda: Inicio + Tienda + secciones.
  const menuLinks = [
    ...(onLanding
      ? []
      : [
          { key: 'inicio', label: NAV.inicio, to: '/' },
          { key: 'tienda', label: NAV.tienda, to: '/tienda', current: onStore },
        ]),
    ...SECTION_LINKS.map(({ id, label }) => (onLanding ? { key: id, label, href: `#${id}` } : { key: id, label, to: `/#${id}` })),
  ]

  const logoContent = (
    <>
      <img
        src="/images/logo.jpg"
        alt=""
        className={`w-9 h-9 rounded-full object-cover border border-sky-200 shadow-xs transition-[scale] duration-300 ease-soft ${
          compacto ? 'scale-90' : ''
        }`}
      />
      <div className="flex flex-col text-left leading-none">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Distribuidora</span>
        <span className="text-sm font-extrabold text-arbell-blue tracking-tight">Bellissima</span>
      </div>
    </>
  )
  const logoClass = 'flex items-center gap-1.5 rounded-lg transition-opacity duration-200 hover:opacity-80'

  return (
    // El header ocupa siempre h-16 en el flujo (sin saltos de layout) y solo se mueve con transform:
    // compacto sube 8 px (y su contenido baja 4 para quedar centrado en lo visible); escondido sube entero.
    <header ref={headerRef} onFocus={alEnfocar} className="sticky top-0 z-40 h-16 pointer-events-none">
      <div
        className={`relative h-16 pointer-events-auto bg-white/95 backdrop-blur-md border-b border-slate-100 transition-[translate,box-shadow] duration-300 ease-soft motion-reduce:transition-none ${
          oculto ? '-translate-y-full' : compacto ? '-translate-y-2' : ''
        } ${oculto ? 'shadow-none' : compacto || menuOpen ? 'shadow-md' : 'shadow-sm'}`}
      >
        <div
          className={`page-container h-full flex items-center justify-between gap-3 transition-[translate] duration-300 ease-soft motion-reduce:transition-none ${
            compacto ? 'translate-y-1' : ''
          }`}
        >
          {onLanding ? (
            <a aria-label="Distribuidora Bellissima - Inicio" className={logoClass} href="#">
              {logoContent}
            </a>
          ) : (
            <Link aria-label="Distribuidora Bellissima - Inicio" className={logoClass} to="/">
              {logoContent}
            </Link>
          )}

          {/* Desktop */}
          <nav aria-label="Principal" className="hidden lg:flex items-center gap-7">
            {!onLanding && (
              <Link to="/" className="link-underline rounded-sm text-sm font-semibold text-slate-600 hover:text-arbell-blue">
                {NAV.inicio}
              </Link>
            )}
            {!onLanding && (
              <Link
                to="/tienda"
                aria-current={onStore ? 'page' : undefined}
                className={`link-underline rounded-sm text-sm font-semibold hover:text-arbell-blue ${
                  onStore ? 'text-arbell-blue' : 'text-slate-600'
                }`}
              >
                {NAV.tienda}
              </Link>
            )}
            {SECTION_LINKS.map(({ id, label }) => {
              const active = activeId === id
              return (
                <SectionLink
                  key={id}
                  id={id}
                  onLanding={onLanding}
                  aria-current={active ? 'location' : undefined}
                  className={`link-underline rounded-sm text-sm font-semibold hover:text-arbell-blue ${
                    active ? 'text-arbell-blue' : 'text-slate-600'
                  }`}
                >
                  {label}
                </SectionLink>
              )
            })}
            {/* En la landing, "Tienda" va como botón (en la tienda ya es un link más de la barra) */}
            {onLanding && (
              <Link className={`${STORE_BUTTON_CLASS} text-sm px-4 py-2`} to="/tienda">
                {NAV.tienda}
                <StoreIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
            {showCart && (
              <span className="-ml-3">
                <BotonCarrito />
              </span>
            )}
          </nav>

          {/* Mobile y tablet */}
          <div className="flex items-center gap-1.5 lg:hidden">
            {onLanding && (
              <Link className={`${STORE_BUTTON_CLASS} text-xs px-3 py-1.5`} to="/tienda">
                {NAV.tienda}
                <StoreIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            )}
            {showCart && <BotonCarrito />}
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMenuOpen((open) => !open)}
              className="flex items-center justify-center w-10 h-10 rounded-full text-slate-700 transition duration-200 hover:bg-slate-100 active:bg-slate-200 active:scale-90"
            >
              {/* Hamburguesa → X: las líneas de arriba y abajo giran hacia el centro */}
              <span aria-hidden="true" className="relative block w-5 h-4">
                <span
                  className={`absolute left-0 top-0 block w-5 h-0.5 rounded-full bg-current transition duration-300 ease-soft ${
                    menuOpen ? 'translate-y-[7px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block w-5 h-0.5 rounded-full bg-current transition duration-200 ${
                    menuOpen ? 'opacity-0 scale-x-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 block w-5 h-0.5 rounded-full bg-current transition duration-300 ease-soft ${
                    menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <nav
          id="menu-mobile"
          aria-label="Menú"
          className={`lg:hidden absolute inset-x-0 top-full bg-white border-b border-slate-100 shadow-lg transition duration-300 ease-soft ${
            menuOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-3'
          }`}
        >
          <ul className="page-container py-2">
            {menuLinks.map(({ key, label, to, href, current }, index) => {
              const linkProps = {
                ref: index === 0 ? firstMenuLinkRef : undefined,
                onClick: closeMenu,
                'aria-current': current ? 'page' : undefined,
                className: `block px-2 py-3 rounded-lg text-sm font-semibold transition-colors duration-200 hover:bg-slate-50 hover:text-arbell-blue ${
                  current ? 'text-arbell-blue' : 'text-slate-700'
                }`,
              }
              return (
                <li key={key} {...menuItemClass(index)}>
                  {to ? (
                    <Link to={to} {...linkProps}>
                      {label}
                    </Link>
                  ) : (
                    <a href={href} {...linkProps}>
                      {label}
                    </a>
                  )}
                </li>
              )
            })}
            {onLanding && (
              <li {...menuItemClass(menuLinks.length)}>
                <Link
                  to="/tienda"
                  onClick={closeMenu}
                  className="mt-1 flex items-center justify-between px-2 py-3 rounded-lg border-t border-slate-100 text-sm font-bold text-arbell-blue transition-colors duration-200 hover:bg-sky-50"
                >
                  {NAV.tienda}
                  <StoreIcon className="w-4 h-4" />
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}
