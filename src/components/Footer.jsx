import { Link, useLocation } from 'react-router'
import { CATALOGO_URL, SECTION_IDS, STORE_URL, whatsappUrl } from '../config.js'
import { FOOTER, NAV } from '../content.js'
import Reveal from './Reveal.jsx'
import Wave from './Wave.jsx'

const EXTERNAL = { rel: 'noopener noreferrer', target: '_blank' }

// to: página de la web; section: ancla en la landing (desde la tienda lleva a "/#seccion"); href: externo
const LINKS = [
  { label: FOOTER.links.tienda, to: '/tienda' },
  { label: FOOTER.links.catalogoArbell, href: STORE_URL, ...EXTERNAL },
  CATALOGO_URL && { label: FOOTER.links.catalogo, href: CATALOGO_URL, ...EXTERNAL },
  { label: NAV.quienesSomos, section: SECTION_IDS.quienesSomos },
  { label: NAV.preguntasFrecuentes, section: SECTION_IDS.preguntasFrecuentes },
  { label: FOOTER.links.contacto, href: whatsappUrl(), ...EXTERNAL },
].filter(Boolean)

function FooterLink({ to, section, onLanding, ...props }) {
  if (to) return <Link to={to} {...props} />
  if (section && !onLanding) return <Link to={`/#${section}`} {...props} />
  return section ? <a href={`#${section}`} {...props} /> : <a {...props} />
}

export default function Footer() {
  const onLanding = useLocation().pathname === '/'

  return (
    <footer className="relative mt-16 lg:mt-24 bg-arbell-navy pt-12 pb-20 lg:pt-16 text-center text-white/70">
      {/* Onda arriba: transición desde el blanco */}
      <Wave className="bottom-full -mb-px text-arbell-navy" />

      <div className="page-container">
        <div className="flex flex-col items-center gap-5 mb-6 lg:flex-row lg:justify-between lg:mb-0 lg:text-left">
          <Reveal y={12} className="flex flex-col items-center lg:flex-row lg:gap-3">
            <img
              src="/images/logo.jpg"
              alt="Distribuidora Bellissima"
              loading="lazy"
              className="w-16 h-16 rounded-full object-cover border-2 border-white/70 shadow-lg shadow-black/30 mb-2 lg:mb-0"
            />
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-base lg:text-lg font-black text-white tracking-tight">Distribuidora Bellissima</span>
              <span className="text-[11px] font-medium text-arbell-accent uppercase tracking-wider">{FOOTER.bajada}</span>
            </div>
          </Reveal>

          <Reveal as="nav" y={12} delay={100} aria-label="Enlaces del pie">
            <ul className="flex flex-wrap items-center justify-center gap-x-4 md:gap-x-2 gap-y-1.5 text-xs lg:text-sm font-medium text-white/80">
              {LINKS.map(({ label, ...linkProps }, index) => (
                <li key={label} className="flex items-center gap-2">
                  {index > 0 && <span aria-hidden="true" className="hidden md:inline text-white/30">·</span>}
                  <FooterLink
                    className="link-underline rounded-sm hover:text-white focus-visible:outline-white"
                    onLanding={onLanding}
                    {...linkProps}
                  >
                    {label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal y={12} delay={200} className="text-[11px] lg:text-xs text-white/50 lg:mt-10 lg:pt-6 lg:border-t lg:border-white/10">
          © {new Date().getFullYear()} {FOOTER.copyright}
        </Reveal>
      </div>
    </footer>
  )
}
