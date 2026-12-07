import { navLinks, site } from '../data/content'

type FooterProps = {
  onOpenIntro: () => void
}

export default function Footer({ onOpenIntro }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <img src="./media/logo-1600.webp" alt="Rebobinar: Cintas de Pesadilla" />
            <p>
              Un juego 2D de terror psicológico y supervivencia. La casa, las cintas y la señal que no
              se apaga.
            </p>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <p className="osd">NAVEGAR</p>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <a href="#controles">Controles</a>
            </div>

            <div className="footer__col">
              <p className="osd">ARCHIVO</p>
              <a href={site.gddUrl} download>
                GDD completo (PDF)
              </a>
              <a href={site.gddHighConceptUrl} download>
                High Concept (PDF)
              </a>
              <a href={site.repo} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={site.releasesUrl} target="_blank" rel="noreferrer">
                Releases
              </a>
              <button type="button" onClick={onOpenIntro}>
                Ver intro
              </button>
            </div>

            <div className="footer__col footer__col--team">
              <p className="osd">EQUIPO</p>
              {site.team.map((name) => (
                <span className="footer__member" key={name}>
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 Rebobinar · Todos los derechos reservados.</p>
          <p className="footer__sp">SP 00:00:00 · FIN DE LA CINTA</p>
        </div>

        <p className="footer__disclaimer">
          Videojuego de terror psicológico. No apto para menores de 15 años. Desarrollado por Iris
          Calizaya Condori, Mathias Adrian Pedraza Meyer y Juan Marcos Sirpa Canqui.
        </p>
      </div>
    </footer>
  )
}
