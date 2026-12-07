import { cards, tapes } from '../data/content'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

export default function LoreSection() {
  return (
    <section className="section" id="historia" aria-labelledby="historia-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="06"
            kicker="ARCHIVO — LA CASA"
            title="La señal viene de dentro"
            headingId="historia-title"
            lead="Una casa heredada, un televisor que no debería encenderse y dos cintas que guardan más que imágenes."
          />
        </Reveal>

        <div className="lore-house">
          <Reveal className="lore-house__media">
            <figure className="lore-image">
              <img
                src="./media/trailer-casa.webp"
                alt="Alex en el dormitorio de la casona, frente a la cama y el televisor"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span className="osd">LA CASA · DORMITORIO PRINCIPAL</span>
                <span>SP 00:00:00</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="lore-house__copy" delay={100}>
            <p className="osd">// EXPEDIENTE VANCE</p>
            <h3>Alex heredó una casa llena de cintas.</h3>
            <p>
              Alex es un técnico especializado en restauración y digitalización de archivos
              audiovisuales. Acepta catalogar la casa de su difunto tío, el Dr. Julián Vance, un
              psiquiatra que grababa sesiones experimentales en VHS.
            </p>
            <p>
              Una noche de tormenta, un fallo eléctrico bloquea la salida y un televisor CRT se
              enciende con un mensaje. Las cintas anclaron los recuerdos a la casa: para salir, Alex
              tendrá que reproducir las sesiones pendientes y reunir las seis cartas.
            </p>

            <blockquote className="crt-quote">
              <p>«Las cintas anclaron los recuerdos a la casa y solo podrá salir si reproduce las sesiones pendientes.»</p>
              <cite>— Registro de Julián Vance</cite>
            </blockquote>
          </Reveal>
        </div>

        <div className="tapes-block">
          <Reveal className="tapes-block__head">
            <p className="osd">LAS DOS CINTAS JUGABLES</p>
            <h3>Dos mapas. Dos formas de perder la señal.</h3>
          </Reveal>

          <div className="tapes-grid">
            {tapes.map((tape, i) => (
              <Reveal key={tape.id} delay={i * 100} className={`tape-card tape-card--${tape.accent}`}>
                <div className="tape-card__img">
                  <img src={tape.image} alt={tape.alt} loading="lazy" decoding="async" />
                  <span className="tape-card__stamp">CINTA {tape.id}</span>
                </div>

                <div className="tape-card__body">
                  <span className="osd">{tape.location}</span>
                  <h4>{tape.title}</h4>
                  <p>{tape.detail}</p>

                  <dl>
                    <div>
                      <dt>Objetivo</dt>
                      <dd>{tape.objective}</dd>
                    </div>
                    <div>
                      <dt>Amenaza</dt>
                      <dd>{tape.threat}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="cards-block">
          <Reveal className="cards-block__head">
            <p className="osd">LAS SEIS CARTAS</p>
            <h3>El archivo que Alex debe completar.</h3>
            <p>
              Cada carta está escondida en la casa y se desbloquea al volver de una cinta. Las seis
              explican qué ocurrió con los pacientes de Vance y cómo cerrar la brecha.
            </p>
          </Reveal>

          <ol className="cards-ledger">
            {cards.map((card) => (
              <li key={card.n} className="card-row">
                <span className="card-row__n">{card.n}</span>
                <div className="card-row__content">
                  <div className="card-row__top">
                    <h4>{card.title}</h4>
                    <span className="osd">{card.location}</span>
                  </div>
                  <p>{card.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <a className="cards-block__link" href="#gdd">
            Leer el expediente completo en el GDD →
          </a>
        </div>
      </div>
    </section>
  )
}
