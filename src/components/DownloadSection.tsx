import { site } from '../data/content'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

export default function DownloadSection() {
  return (
    <section className="section section--wood" id="descargar" aria-labelledby="descargar-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="03"
            kicker="VERSIÓN EJECUTABLE — WINDOWS"
            title="Descargar la cinta"
            headingId="descargar-title"
            lead="La misma experiencia, sin depender del navegador. La versión para Windows incluye la casa y las dos cintas jugables."
          />
        </Reveal>

        <div className="download-layout">
          <Reveal className="download-layout__visual">
            <div className="tape-box" aria-hidden="true">
              <div className="tape-box__spine" />
              <div className="tape-box__content">
                <div className="tape-box__top">
                  <span className="tape-box__brand">REBOBINAR</span>
                  <span className="tape-box__sub">CINTAS DE PESADILLA</span>
                </div>

                <div className="tape-box__window">
                  <span />
                  <span />
                  <i className="tape-box__ridge" />
                </div>

                <div className="tape-box__label">
                  <span>WINDOWS x64</span>
                  <span>v1.0</span>
                </div>

                <div className="tape-box__bottom">
                  <span>SP 00:00:00</span>
                  <span>2D · +15</span>
                </div>
              </div>
            </div>
            <p className="download-layout__caption">
              <span className="osd">CINTA 03</span>
              <span>Copia de seguridad · Windows</span>
            </p>
          </Reveal>

          <Reveal className="download-layout__info" delay={100}>
            <div className="download-info">
              <p className="osd">VERSIÓN EJECUTABLE · WINDOWS 10 / 11</p>
              <h3>La cinta, sin navegador.</h3>
              <p>
                Descarga la versión completa para Windows 10/11. Incluye la casa y las dos cintas
                jugables. No requiere instalación.
              </p>

              <div className="download-actions">
                {site.downloadUrl ? (
                  <a className="btn btn--primary" href={site.downloadUrl} download>
                    Descargar .zip <span aria-hidden="true">↓</span>
                  </a>
                ) : (
                  <button className="btn btn--disabled" type="button" disabled>
                    Ejecutable en preparación
                  </button>
                )}
                <a
                  className="btn btn--ghost"
                  href={site.releasesUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver GitHub Releases
                </a>
              </div>

              {!site.downloadUrl && (
                <p className="download-pending">
                  El ejecutable se publicará en GitHub Releases cuando termine la compilación. Mientras
                  tanto, el juego web ya está disponible.
                </p>
              )}

              <dl className="download-meta">
                <div>
                  <dt>Sistema</dt>
                  <dd>Windows 10 / 11 · 64 bits</dd>
                </div>
                <div>
                  <dt>Espacio</dt>
                  <dd>≈ 200 MB</dd>
                </div>
                <div>
                  <dt>Entrada</dt>
                  <dd>Teclado y ratón</dd>
                </div>
                <div>
                  <dt>Instalación</dt>
                  <dd>Ninguna · descomprimir</dd>
                </div>
              </dl>

              <ol className="download-steps">
                <li>
                  <span>01</span>
                  <p>
                    Descarga el archivo <code>.zip</code>.
                  </p>
                </li>
                <li>
                  <span>02</span>
                  <p>Descomprime la carpeta en tu equipo.</p>
                </li>
                <li>
                  <span>03</span>
                  <p>
                    Ejecuta <code>Rebobinar Cintas de Pesadilla.exe</code>.
                  </p>
                </li>
              </ol>

              <p className="download-note">
                Si Windows SmartScreen muestra una advertencia, elige «Más información» → «Ejecutar de
                todas formas». El ejecutable no está firmado.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
