import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { scrollTo } from '../hooks/useSmoothScroll'

const ease = [0.16, 1, 0.3, 1]
const lines = ['I cut stories.', 'I design attention.', 'I build the web.']

export default function Hero() {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero-inner" style={{ y, opacity, scale }}>
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>
          {profile.name} · {profile.location}
        </motion.p>
        <h1 className="hero-title">
          {lines.map((l, i) => (
            <span className="line-mask" key={l}>
              <motion.span
                className={`line ${i === 1 ? 'is-lemon' : ''} ${i === 2 ? 'is-lavender' : ''}`}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.2, delay: 0.15 + i * 0.12, ease }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }}>
          {profile.roles.join(' · ')}
        </motion.p>
        <motion.div className="hero-ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.85, ease }}>
          <a href="#showreel" className="btn" onClick={(e) => { e.preventDefault(); scrollTo('#showreel') }}>Watch the reel</a>
          <a href="#contact" className="btn btn--ghost" onClick={(e) => { e.preventDefault(); scrollTo('#contact') }}>Work with me</a>
        </motion.div>
      </motion.div>
      <div className="scroll-hint" aria-hidden="true"><span /></div>
    </section>
  )
}
