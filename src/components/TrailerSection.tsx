import { useRef, useState } from 'react'
import { site, trailerChapters } from '../data/content'
import SectionHeader from './SectionHeader'
import Reveal from './Reveal'

export default function TrailerSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const seek = (time: number) => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = time
    video.play().catch(() => undefined)
  }

  return (
    <section className="section" id="trailer" aria-labelledby="trailer-title">
      <div className="section__inner">
        <Reveal>
          <SectionHeader
            index="02"
            kicker="TRÁILER OFICIAL — 32 S"
            title="La cinta completa"
            headingId="trailer-title"
            lead="La casa, El Pasillo y El Origen en menos de un minuto. Sube el volumen: la señal no avisa dos veces."
          />
        </Reveal>

        <div className="trailer-layout">
          <Reveal className="trailer-layout__main">
            <figure className="video-shell">
              <div className="video-shell__bar">
                <span className="crt__rec">
                  <i aria-hidden="true" /> PLAY ▶
                </span>
                <span>TRÁILER · 00:32</span>
              </div>

              <div className="video-shell__screen">
                <video
                  ref={videoRef}
                  poster="./media/trailer-poster.webp"
                  preload="metadata"
                  controls
                  playsInline
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                >
                  <source src={site.trailerUrl} type="video/mp4" />
                  <track
                    kind="captions"
                    src="./media/trailer.vtt"
                    srcLang="es"
                    label="Español (descriptivo)"
                    default
                  />
                  Tu navegador no soporta video HTML5. <a href={site.trailerUrl}>Descarga el tráiler</a>.
                </video>

                {!playing && (
                  <div className="video-shell__overlay">
                    <button
                      type="button"
                      className="video-shell__play"
                      onClick={() => videoRef.current?.play()}
                      aria-label="Reproducir el tráiler"
                    >
                      ▶
                    </button>
                  </div>
                )}
              </div>

              <figcaption className="video-shell__meta">
                <span>TRÁILER OFICIAL · 32 S</span>
                <span>1280 × 720 · 30 FPS</span>
                <span>AUDIO ESTÉREO</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="trailer-layout__side" delay={100}>
            <div className="chapters">
              <p className="osd">CAPÍTULOS</p>
              <ul>
                {trailerChapters.map((chapter) => (
                  <li key={chapter.code}>
                    <button type="button" onClick={() => seek(chapter.time)}>
                      <span className="chapter__time">{chapter.code}</span>
                      <span className="chapter__label">{chapter.label}</span>
                      <span className="chapter__arrow" aria-hidden="true">
                        ▶
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <blockquote className="trailer-quote">
              <p>«Las cintas anclaron los recuerdos a la casa y solo podrá salir si reproduce las sesiones pendientes.»</p>
              <cite>— Registro de Julián Vance</cite>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
