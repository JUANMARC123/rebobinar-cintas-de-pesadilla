import { useState } from 'react'
import { site } from '../data/content'

const menuItems = [
  { href: '#jugar', key: 'PLAY', label: 'Jugar ahora', meta: 'WEBGL · TECLADO', accent: true },
  { href: '#trailer', key: 'TRÁILER', label: 'Ver el tráiler', meta: '32 S' },
  { href: '#descargar', key: 'DESCARGAR', label: 'Versión Windows', meta: 'X64' },
  { href: '#gdd', key: 'GDD', label: 'Documento PDF', meta: `V${site.gddVersion}` },
  { href: '#controles', key: 'CONTROLES', label: 'Cómo sobrevivir', meta: 'WASD' },
]

type HeroProps = {
  onOpenIntro: () => void
}

export default function Hero({ onOpenIntro }: HeroProps) {
  const [selected, setSelected] = useState(0)

  return (
    <section className="hero" id="inicio">
      <div className="hero__bg" style={{ backgroundImage: "url('./media/hero.webp')" }} />
      <div className="hero__shade" />
      <div className="hero__scanlines scanlines" />
      <div className="hero__tracking" />

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="osd hero__kicker">// ARCHIVO 1996 — CINTA SIN CATALOGAR</p>

          <h1 className="hero__logo">
            <img src="./media/logo-1600.webp" alt="Rebobinar: Cintas de Pesadilla" />
          </h1>

          <p className="hero__tagline">
            Cada cinta guarda un recuerdo.
            <br />
            Algunos no quieren ser vistos.
          </p>

          <p className="hero__lead">
            Un juego 2D de terror psicológico y supervivencia. Explora la casona, reproduce las
            cintas y no dejes que la señal se pierda.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#jugar">
              <span aria-hidden="true">▶</span> Jugar ahora
            </a>
            <a className="btn btn--ghost" href="#trailer">
              Ver el tráiler
            </a>
            <button className="link-button" type="button" onClick={onOpenIntro}>
              Insertar cinta de apertura
            </button>
          </div>

          <dl className="hero__facts">
            <div>
              <dt>Formato</dt>
              <dd>2D · Vista cenital</dd>
            </div>
            <div>
              <dt>Contenido</dt>
              <dd>2 cintas + casa</dd>
            </div>
            <div>
              <dt>Edad</dt>
              <dd>+15</dd>
            </div>
          </dl>
        </div>

        <div className="hero__menu">
          <nav className="main-menu" aria-label="Menú principal">
            <div className="main-menu__head">
              <span className="osd">MENÚ PRINCIPAL</span>
              <span className="main-menu__sp">SP 00:00:00</span>
            </div>

            <ul>
              {menuItems.map((item, i) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`main-menu__item ${selected === i ? 'is-selected' : ''} ${
                      item.accent ? 'is-accent' : ''
                    }`}
                    onMouseEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                  >
                    <span className="main-menu__arrow" aria-hidden="true">
                      ▸
                    </span>
                    <span className="main-menu__key">{item.key}</span>
                    <span className="main-menu__label">{item.label}</span>
                    <span className="main-menu__meta">{item.meta}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="main-menu__foot">
              <span>VHS · COLOR · 2D</span>
              <span className="main-menu__rec">
                <i aria-hidden="true" /> REC
              </span>
            </div>
          </nav>
          <p className="hero__note">Sitio oficial · Versión {site.version}</p>
        </div>
      </div>

      <a className="hero__scroll" href="#jugar">
        <span>DESLIZA PARA REBOBINAR</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  )
}
