import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import Nav from './components/Nav'
import FloatingChat from './components/FloatingChat'
import MusicPlayer from './components/MusicPlayer'
import SpaceBackground from './components/SpaceBackground'
import Hero from './sections/Hero'
import Showreel from './sections/Showreel'
import EditCode from './sections/EditCode'
import Work from './sections/Work'
import Services from './sections/Services'
import Brand from './sections/Brand'
import Projects from './sections/Projects'
import Tools from './sections/Tools'
import About from './sections/About'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useMagnetic } from './hooks/useMagnetic'
import { useIsMobile, useMedia, useReducedMotion } from './hooks/useMedia'

export default function App() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  // Coming back from the reels page: skip the intro and land where the visitor left.
  const [returnY] = useState(() => {
    try {
      const y = sessionStorage.getItem('paniii-return-y')
      sessionStorage.removeItem('paniii-return-y')
      return y === null ? null : Number(y)
    } catch { return null }
  })
  const [ready, setReady] = useState(reduced || returnY !== null)
  useEffect(() => {
    if (returnY === null) return
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    const go = () => window.scrollTo({ top: returnY, behavior: 'instant' })
    go()
    const t = [setTimeout(go, 120), setTimeout(go, 500)] // again once 3D sections have laid out
    return () => t.forEach(clearTimeout)
  }, [returnY])
  useEffect(() => {
    // Back from the reels page can restore this page from the browser cache: it's already in place, just clear the flag.
    const onShow = (e) => { if (e.persisted) try { sessionStorage.removeItem('paniii-return-y') } catch { /* ignore */ } }
    window.addEventListener('pageshow', onShow)
    return () => window.removeEventListener('pageshow', onShow)
  }, [])
  const touch = useMedia('(pointer: coarse)')
  useMagnetic('.btn')
  useSmoothScroll(!reduced && !mobile && !touch) // native scrolling feels smoothest on phones and tablets

  return (
    <>
      <SpaceBackground reduced={reduced} />
      {!reduced && !ready && <Loader onDone={() => setReady(true)} />}
      <Nav />
      <main>
        <Hero ready={ready} mobile={mobile} reduced={reduced} />
        <Showreel />
        <EditCode mobile={mobile} />
        <Work />
        <Services />
        <Brand />
        <Projects />
        <Tools />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingChat />
      <MusicPlayer />
    </>
  )
}
