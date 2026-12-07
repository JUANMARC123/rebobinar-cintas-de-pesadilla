import { useRef, useState } from 'react'
import { controls, site } from '../data/content'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

export default function GameSection() {
  const frameRef = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const startGame = () => {
    setLoaded(false)
    setStarted(true)
  }

  const reload = () => {
    setLoaded(false)
    setReloadKey((value) => value + 1)
    setStarted(true)
  }

  const goFullscreen = () => {
    const frame = frameRef.current
    if (!frame) return

    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined)
      return
    }

    frame.requestFullscreen().catch(() => undefined)
  }

  return (
    <section className="section section--dark" id="jugar" aria-labelledby="jugar-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="01"
            kicker="CINTA 01 — EL PASILLO"
            title="Jugar ahora"
            headingId="jugar-title"
            lead="La cinta ya está en el reproductor. Entra en la casa, coge la linterna y no dejes que La Estática te encuentre."
          />
        </Reveal>

        <div className="game-layout">
          <Reveal className="game-layout__main">
            <div className="crt" ref={frameRef}>
              <div className="crt__bar crt__bar--top">
                <span className="crt__rec">
                  <i aria-hidden="true" /> PLAY ▶
                </span>
                <span>SP 00:00:00</span>
              </div>

              <div className={`crt__screen ${started ? 'is-started' : ''}`}>
                {!started ? (
                  <div className="crt__poster">
                    <img
                      src="./media/game-poster.webp"
                      alt="Alex en el dormitorio de la casona, con el HUD del juego visible"
                    />
                    <div className="crt__overlay">
                      <div className="crt__overlay-inner">
                        <p className="osd">CINTA 01 — EL PASILLO</p>
                        <button className="btn btn--primary crt__insert" type="button" onClick={startGame}>
                          <span aria-hidden="true">▶</span> Insertar cinta
                        </button>
                        <p className="crt__hint">
                          La primera carga descarga ≈129 MB. Si el teclado no responde, haz clic dentro
                          del marco.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <iframe
                      key={reloadKey}
                      className="crt__iframe"
                      src={site.gameUrl}
                      title="Rebobinar: Cintas de Pesadilla — juego web"
                      allow="autoplay; fullscreen; gamepad"
                      allowFullScreen
                      onLoad={() => setLoaded(true)}
                    />

                    {!loaded && (
                      <div className="crt__loading" role="status" aria-live="polite">
                        <p className="osd">CARGANDO CINTA…</p>
                        <div className="crt__progress" aria-hidden="true">
                          <span />
                        </div>
                        <p className="crt__loading-note">Preparando la señal…</p>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="crt__bar crt__bar--bottom">
                <span>{!started ? 'EN ESPERA' : loaded ? 'SEÑAL ESTABLE' : 'CARGANDO'}</span>
                <div className="crt__actions">
                  {started && (
                    <button type="button" onClick={reload}>
                      REINICIAR
                    </button>
                  )}
                  {started && (
                    <button type="button" onClick={goFullscreen}>
                      PANTALLA COMPLETA
                    </button>
                  )}
                  <a href={site.gameUrl} target="_blank" rel="noreferrer">
                    ABRIR EN PESTAÑA
                  </a>
                </div>
              </div>
            </div>

            <p className="game-caption">
              <span className="osd">WEBGL · 16:10</span>
              <span>
                El juego se ejecuta en el navegador. Para una experiencia más estable, usa Chrome,
                Edge o Firefox en escritorio.
              </span>
            </p>
          </Reveal>

          <Reveal className="game-layout__side" delay={100}>
            <aside className="game-side">
              <div className="panel">
                <div className="panel__head">CONTROLES RÁPIDOS</div>
                <ul className="mini-controls">
                  {controls.slice(0, 6).map((control) => (
                    <li key={control.label}>
                      <span className="mini-controls__keys">
                        {control.keys.map((key) => (
                          <kbd key={key}>{key}</kbd>
                        ))}
                      </span>
                      <span>{control.label}</span>
                    </li>
                  ))}
                </ul>
                <a className="panel__link" href="#controles">
                  Ver el manual completo →
                </a>
              </div>

              <div className="panel panel--objective">
                <div className="panel__head">OBJETIVO — CINTA 01</div>
                <h3>El Pasillo</h3>
                <p>
                  Recoge los cuatro fusibles y reactiva el ascensor. La linterna congela a La Estática
                  durante 5 segundos.
                </p>
                <dl className="mini-stats">
                  <div>
                    <dt>Vida</dt>
                    <dd className="stat-health">100</dd>
                  </div>
                  <div>
                    <dt>Estamina</dt>
                    <dd className="stat-stamina">100</dd>
                  </div>
                  <div>
                    <dt>Batería</dt>
                    <dd className="stat-battery">100%</dd>
                  </div>
                </dl>
              </div>

              <p className="game-side__warning">
                La primera carga descarga ≈129 MB. El juego se ejecuta en el navegador; no necesitas
                instalar nada.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
