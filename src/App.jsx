import { lazy, Suspense } from 'react'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import Statement from './sections/Statement'
import Showreel from './sections/Showreel'
import Work from './sections/Work'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Tools from './sections/Tools'
import About from './sections/About'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { useIsMobile, useReducedMotion } from './hooks/useMedia'

// The WebGL scene is code-split so text paints first.
const Scene = lazy(() => import('./three/Scene'))

export default function App() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  useSmoothScroll(!reduced && !mobile)

  return (
    <>
      <Suspense fallback={null}>
        <Scene mobile={mobile} reduced={reduced} />
      </Suspense>
      <div className="vignette" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Showreel />
        <Work />
        <Services />
        <Projects />
        <Tools />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
