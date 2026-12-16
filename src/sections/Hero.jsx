import { motion, useScroll, useTransform } from 'framer-motion'
import { lazy, Suspense, useRef } from 'react'
import { gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { profile, whatsappUrl } from '../data/profile'
import { scrollTo } from '../hooks/useSmoothScroll'
import WhatsAppIcon from '../components/WhatsAppIcon'

const HeroScene = lazy(() => import('../three/HeroScene'))
const ease = [0.16, 1, 0.3, 1]
const lines = ['I cut stories.', 'I design attention.', 'I build the web.']

export default function Hero({ ready, mobile, reduced }) {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const eyebrow = useRef()
  // GSAP ScrambleText: the name line decodes like a timecode readout once the intro has finished.
  useGSAP(() => {
    if (!ready || prefersReducedMotion()) return
    gsap.to(eyebrow.current, {
      duration: 1.6,
      delay: 0.15,
      scrambleText: { text: `${profile.name} · ${profile.location}`, chars: '0123456789:', speed: 0.6, revealDelay: 0.3 },
      ease: 'none',
    })
  }, { dependencies: [ready] })
  const go = (d) => (ready ? { opacity: 1, y: 0, transition: { duration: 1, delay: d, ease } } : {})

  return (
    <section id="top" className="hero" ref={ref}>
      <Suspense fallback={null}>
        <HeroScene mobile={mobile} reduced={reduced} />
      </Suspense>
      <motion.div className="hero-inner" style={{ y, opacity, scale }}>
        <motion.p ref={eyebrow} className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={go(0)}>
          {profile.name} · {profile.location}
        </motion.p>
        <h1 className="hero-title">
          {lines.map((l, i) => (
            <span className="line-mask" key={l}>
              <motion.span
                className={`line ${i === 1 ? 'is-lemon' : ''} ${i === 2 ? 'is-lavender' : ''}`}
                initial={{ y: '110%' }}
                animate={ready ? { y: '0%' } : {}}
                transition={{ duration: 1.2, delay: 0.1 + i * 0.12, ease }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="hero-sub" initial={{ opacity: 0, y: 20 }} animate={go(0.55)}>
          {profile.roles.join(' · ')}
        </motion.p>
        <motion.div className="hero-ctas" initial={{ opacity: 0, y: 20 }} animate={go(0.7)}>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn"><WhatsAppIcon /> Let's talk</a>
          <a href="#work" className="btn btn--ghost" onClick={(e) => { e.preventDefault(); scrollTo('#work') }}>See my work</a>
        </motion.div>
      </motion.div>
      <div className="scroll-hint" aria-hidden="true"><span /></div>
    </section>
  )
}
