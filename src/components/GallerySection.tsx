import { gallery } from '../data/content'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

export default function GallerySection() {
  return (
    <section className="section section--dark" id="galeria" aria-labelledby="galeria-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="07"
            kicker="FOTOGRAMAS — SEÑAL RECUPERADA"
            title="Fotogramas"
            headingId="galeria-title"
            lead="Cinco fragmentos de la cinta. La casa, el pasillo, el origen y la estática que lo conecta todo."
          />
        </Reveal>

        <div className="gallery-grid">
          {gallery.map((item, i) => (
            <Reveal key={item.src} delay={i * 60} className={`gallery-item gallery-item--${i + 1}`}>
              <figure>
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                <figcaption>
                  <span>{item.time}</span>
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <div className="gallery-foot">
          <p className="osd">CAPTURAS DEL TRÁILER OFICIAL</p>
          <a className="btn btn--ghost" href="#trailer">
            Ver el tráiler completo
          </a>
        </div>
      </div>
    </section>
  )
}
