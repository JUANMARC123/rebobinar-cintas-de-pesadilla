import { site } from '../data/content'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

const contents = [
  ['01', 'Título y concepto', 'La idea, el género y el público objetivo.'],
  ['02', 'Historia y personajes', 'Alex, Julián Vance y la casa que guarda las sesiones.'],
  ['03', 'Mecánicas y controles', 'Vida, estamina, batería, linterna y rebobinado.'],
  ['04', 'Cintas y enemigos', 'El Pasillo, El Origen, La Estática y los Guardianes.'],
  ['05', 'Estilo visual y sonoro', 'VHS, CRT, pixel art y sonido analógico.'],
  ['06', 'Victoria y derrota', 'Cómo se cierra la brecha y cómo se pierde la señal.'],
]

export default function GddSection() {
  return (
    <section className="section" id="gdd" aria-labelledby="gdd-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="04"
            kicker="DOCUMENTO DE DISEÑO — PDF"
            title="El expediente"
            headingId="gdd-title"
            lead="El documento que explica la casa, las cintas y las reglas de la señal. La versión publicada y el GDD cuentan la misma historia."
          />
        </Reveal>

        <div className="gdd-layout">
          <Reveal className="gdd-layout__doc">
            <article className="gdd-doc">
              <div className="gdd-doc__stamp" aria-hidden="true">
                ARCHIVO 03
              </div>

              <p className="gdd-doc__kicker">DOCUMENTO DE DISEÑO · PARTE I</p>
              <h3>Rebobinar: Cintas de Pesadilla</h3>
              <p className="gdd-doc__sub">High Concept Document</p>

              <dl className="gdd-doc__meta">
                <div>
                  <dt>Versión</dt>
                  <dd>{site.version}</dd>
                </div>
                <div>
                  <dt>Páginas</dt>
                  <dd>8</dd>
                </div>
                <div>
                  <dt>Formato</dt>
                  <dd>PDF</dd>
                </div>
              </dl>

              <ul className="gdd-doc__toc">
                {contents.map(([n, title]) => (
                  <li key={n}>
                    <span>{n}</span>
                    {title}
                  </li>
                ))}
              </ul>

              <a className="btn btn--primary" href={site.gddUrl} download>
                Descargar GDD (PDF) <span aria-hidden="true">↓</span>
              </a>
              <p className="gdd-doc__note">PDF · 8 páginas · Versión {site.version}</p>
            </article>
          </Reveal>

          <Reveal className="gdd-layout__info" delay={100}>
            <div className="gdd-info">
              <h3>Todo lo que hay detrás de la señal.</h3>
              <p>
                El GDD recoge el high concept, la historia, los personajes, las mecánicas y las
                condiciones de victoria y derrota. Es el documento de referencia de la versión 1.0:
                la casa, El Pasillo y El Origen.
              </p>

              <ul className="gdd-info__list">
                {contents.map(([n, title, detail]) => (
                  <li key={n}>
                    <span>{n}</span>
                    <div>
                      <strong>{title}</strong>
                      <p>{detail}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <a
                className="btn btn--ghost"
                href={site.gddUrl}
                target="_blank"
                rel="noreferrer"
              >
                Abrir en el navegador <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
