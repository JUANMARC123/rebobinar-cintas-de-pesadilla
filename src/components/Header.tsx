import { useEffect, useState } from 'react'
import { navLinks } from '../data/content'

const sectionIds = ['inicio', 'jugar', 'trailer', 'descargar', 'gdd', 'controles']

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="brand"
          href="#inicio"
          aria-label="Rebobinar: Cintas de Pesadilla — volver al inicio"
          onClick={() => setOpen(false)}
        >
          <img src="./media/logo-800.webp" alt="Rebobinar: Cintas de Pesadilla" />
        </a>

        <nav id="menu-principal" className={`nav ${open ? 'is-open' : ''}`} aria-label="Navegación principal">
          {navLinks.map((link, i) => {
            const id = link.href.slice(1)
            const isActive = active === id
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? 'is-active' : ''}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="nav__index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {link.label}
              </a>
            )
          })}
          <a href="#controles" className="nav__secondary" onClick={() => setOpen(false)}>
            Controles
          </a>
        </nav>

        <div className="header-meta" aria-hidden="true">
          <span className="rec">
            <i /> REC
          </span>
          <span className="sp">SP 00:00:00</span>
        </div>

        <button
          className={`menu-button ${open ? 'is-open' : ''}`}
          type="button"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
