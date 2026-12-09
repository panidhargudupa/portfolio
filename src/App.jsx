import { useState } from 'react'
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
import { useIsMobile, useMedia, useReducedMotion } from './hooks/useMedia'

export default function App() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const [ready, setReady] = useState(reduced)
  const touch = useMedia('(pointer: coarse)')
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
