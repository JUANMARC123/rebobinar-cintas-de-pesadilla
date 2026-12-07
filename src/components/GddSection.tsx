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

const documents = [
  {
    id: 'gdd',
    stamp: 'ARCHIVO 03',
    kicker: 'DOCUMENTO OFICIAL · GDD',
    subtitle: 'Game Design Document',
    version: site.gddVersion,
    pages: '10',
    url: site.gddUrl,
    description:
      'Documento completo: concepto, narrativa, mecánicas, arte, sonido, producción y créditos.',
    action: 'Descargar GDD completo (PDF)',
    note: 'PDF · 10 páginas · Versión 1.1',
    alt: false,
  },
  {
    id: 'high-concept',
    stamp: 'ARCHIVO 03 · B',
    kicker: 'VERSIÓN BREVE · PARTE I',
    subtitle: 'High Concept Document',
    version: site.gddHighConceptVersion,
    pages: '8',
    url: site.gddHighConceptUrl,
    description:
      'La presentación breve: idea, tono, alcance, referencias y objetivos del proyecto.',
    action: 'Descargar High Concept (PDF)',
    note: 'PDF · 8 páginas · Versión 1.0',
    alt: true,
  },
]

export default function GddSection() {
  return (
    <section className="section" id="gdd" aria-labelledby="gdd-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="04"
            kicker="DOCUMENTOS DE DISEÑO — PDF"
            title="El expediente"
            headingId="gdd-title"
            lead="Dos documentos, una misma casa: el GDD completo v1.1 y la versión breve que presentó el proyecto. La versión publicada del juego sigue siendo la 1.0."
          />
        </Reveal>

        <div className="gdd-docs">
          {documents.map((document, index) => (
            <Reveal className="gdd-docs__item" delay={index * 100} key={document.id}>
              <article className={`gdd-doc${document.alt ? ' gdd-doc--alt' : ''}`}>
                <div className="gdd-doc__stamp" aria-hidden="true">
                  {document.stamp}
                </div>

                <p className="gdd-doc__kicker">{document.kicker}</p>
                <h3>Rebobinar: Cintas de Pesadilla</h3>
                <p className="gdd-doc__sub">{document.subtitle}</p>

                <dl className="gdd-doc__meta">
                  <div>
                    <dt>Versión</dt>
                    <dd>{document.version}</dd>
                  </div>
                  <div>
                    <dt>Páginas</dt>
                    <dd>{document.pages}</dd>
                  </div>
                  <div>
                    <dt>Formato</dt>
                    <dd>PDF</dd>
                  </div>
                </dl>

                <p className="gdd-doc__desc">{document.description}</p>

                <div className="gdd-doc__actions">
                  <a className="btn btn--primary" href={document.url} download>
                    {document.action} <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    className="gdd-doc__open"
                    href={document.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Abrir en el navegador <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <p className="gdd-doc__note">{document.note}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="gdd-info gdd-info--wide" delay={150}>
          <h3>Todo lo que hay detrás de la señal.</h3>
          <p>
            El GDD completo (v1.1) recoge el high concept, la historia, los personajes, las
            mecánicas y las condiciones de victoria y derrota. El High Concept (v1.0) es la versión
            breve de presentación. Ambos acompañan a la versión 1.0 del juego: la casa, El Pasillo
            y El Origen.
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
        </Reveal>
      </div>
    </section>
  )
}
