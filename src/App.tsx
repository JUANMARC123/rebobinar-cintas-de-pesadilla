import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import GameSection from './components/GameSection'
import TrailerSection from './components/TrailerSection'
import DownloadSection from './components/DownloadSection'
import GddSection from './components/GddSection'
import ControlsSection from './components/ControlsSection'
import LoreSection from './components/LoreSection'
import GallerySection from './components/GallerySection'
import Footer from './components/Footer'
import IntroTape from './components/IntroTape'

const INTRO_KEY = 'rebobinar:intro'

export default function App() {
  const [introOpen, setIntroOpen] = useState(() => {
    if (typeof window === 'undefined') return false

    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
      return sessionStorage.getItem(INTRO_KEY) !== 'seen'
    } catch {
      return true
    }
  })

  const closeIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, 'seen')
    } catch {
      // sessionStorage puede no estar disponible en algunos navegadores.
    }
    setIntroOpen(false)
  }, [])

  const openIntro = useCallback(() => setIntroOpen(true), [])

  useEffect(() => {
    document.body.classList.toggle('intro-open', introOpen)
    return () => document.body.classList.remove('intro-open')
  }, [introOpen])

  return (
    <>
      <a className="skip-link" href="#jugar">
        Saltar al juego
      </a>

      <Header />

      <main id="contenido">
        <Hero onOpenIntro={openIntro} />
        <Ticker />
        <GameSection />
        <TrailerSection />
        <DownloadSection />
        <GddSection />
        <ControlsSection />
        <LoreSection />
        <GallerySection />
      </main>

      <Footer onOpenIntro={openIntro} />

      <IntroTape open={introOpen} onClose={closeIntro} />
    </>
  )
}
