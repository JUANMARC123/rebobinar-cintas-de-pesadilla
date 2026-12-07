import { useEffect, useRef, useState } from 'react'
import { site } from '../data/content'

type IntroTapeProps = {
  open: boolean
  onClose: () => void
}

export default function IntroTape({ open, onClose }: IntroTapeProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const insertRef = useRef<HTMLButtonElement>(null)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    if (!open) return

    setStarted(false)
    setMuted(false)

    const timer = window.setTimeout(() => insertRef.current?.focus(), 120)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  const start = () => {
    const video = videoRef.current
    if (!video) return

    video.muted = false
    video.currentTime = 0
    video.play().catch(() => {
      video.muted = true
      setMuted(true)
      video.play().catch(() => undefined)
    })
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return

    const next = !video.muted
    video.muted = next
    setMuted(next)
  }

  return (
    <div className="intro-overlay" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <h2 id="intro-title" className="sr-only">
        Cinta de apertura
      </h2>
      <div className="intro-overlay__scanlines scanlines" aria-hidden="true" />

      <div className="intro-overlay__inner">
        <img
          className="intro-logo"
          src="./media/logo-800.webp"
          alt="Rebobinar: Cintas de Pesadilla"
        />

        <div className="intro-crt">
          <div className="intro-crt__bar">
            <span>{started ? 'PLAY ▶' : 'STOP ■'}</span>
            <span>SP 00:00:00</span>
          </div>

          <div className="intro-crt__screen">
            <video
              ref={videoRef}
              src={site.introUrl}
              poster="./media/intro-poster.webp"
              preload="metadata"
              playsInline
              onPlay={() => setStarted(true)}
              onEnded={onClose}
            />

            {!started && (
              <button ref={insertRef} className="intro-crt__insert" type="button" onClick={start}>
                <span aria-hidden="true">▶</span> INSERTAR CINTA
              </button>
            )}

            {started && <div className="intro-crt__osd">PLAY ▶</div>}
          </div>

          <div className="intro-crt__bar intro-crt__bar--bottom">
            <span>{started ? 'REPRODUCIENDO' : 'LISTO PARA REPRODUCIR'}</span>
            <div className="intro-crt__controls">
              {started && (
                <button type="button" onClick={toggleMute} aria-pressed={!muted}>
                  {muted ? 'SIN SONIDO' : 'SONIDO'}
                </button>
              )}
              <button type="button" onClick={onClose}>
                SALTAR
              </button>
            </div>
          </div>
        </div>

        <p className="intro-overlay__hint">
          Una cinta de apertura. Puedes saltarla y entrar directamente.
        </p>
      </div>
    </div>
  )
}
