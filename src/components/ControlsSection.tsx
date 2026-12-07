import { controls, tapes } from '../data/content'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

export default function ControlsSection() {
  return (
    <section className="section section--dark" id="controles" aria-labelledby="controles-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="05"
            kicker="MANUAL DE SUPERVIVENCIA"
            title="Cómo sobrevivir"
            headingId="controles-title"
            lead="La casa no perdona los reflejos tardíos. Estos son los controles y los objetivos de las dos cintas."
          />
        </Reveal>

        <div className="controls-layout">
          <Reveal className="controls-layout__manual">
            <div className="manual">
              <div className="manual__head">
                <span className="osd">REF. RB-01 · CONTROLES</span>
                <span>TECLADO + RATÓN</span>
              </div>

              <ul>
                {controls.map((control) => (
                  <li key={control.label} className="control-row">
                    <span className="keys">
                      {control.keys.map((key) => (
                        <kbd key={key}>{key}</kbd>
                      ))}
                    </span>
                    <span className="control-label">
                      {control.label}
                      <small>{control.detail}</small>
                    </span>
                  </li>
                ))}
              </ul>

              <p className="manual__note">
                El juego está pensado para escritorio. En móvil o tablet no hay controles táctiles.
              </p>
            </div>
          </Reveal>

          <Reveal className="controls-layout__side" delay={100}>
            <div className="objectives">
              <p className="osd">OBJETIVOS POR CINTA</p>

              {tapes.map((tape) => (
                <article key={tape.id} className={`objective objective--${tape.accent}`}>
                  <span className="objective__id">CINTA {tape.id}</span>
                  <h3>{tape.title}</h3>
                  <p>{tape.objective}</p>
                  <p className="objective__threat">
                    <span>AMENAZA</span> {tape.threat}
                  </p>
                </article>
              ))}
            </div>

            <div className="tips">
              <p className="osd">CONSEJOS</p>
              <ul>
                <li>La linterna no es solo para ver: congela a La Estática durante 5 segundos.</li>
                <li>No corras sin estamina. Los Guardianes castigan los callejones sin salida.</li>
                <li>Rebobinar conserva la vida, la batería y las consolas ya activadas.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
