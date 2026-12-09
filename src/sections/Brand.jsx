import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import { brandSteps } from '../data/brand'

// Small animated icon per step.
const icons = {
  Identity: (
    <svg viewBox="0 0 48 48" className="bi bi-identity"><circle cx="24" cy="24" r="14" /><path d="M24 10v28M10 24h28" /><circle className="bi-dot" cx="24" cy="24" r="4" /></svg>
  ),
  Content: (
    <svg viewBox="0 0 48 48" className="bi bi-content"><rect x="10" y="8" width="28" height="32" rx="5" /><path className="bi-play" d="M21 18v12l10-6z" /></svg>
  ),
  Presence: (
    <svg viewBox="0 0 48 48" className="bi bi-presence"><rect x="6" y="10" width="36" height="26" rx="4" /><path d="M6 17h36" /><path className="bi-scan" d="M12 24h18M12 29h10" /></svg>
  ),
  Automation: (
    <svg viewBox="0 0 48 48" className="bi bi-auto"><g className="bi-gear"><circle cx="24" cy="24" r="7" /><path d="M24 9v6M24 33v6M9 24h6M33 24h6M13.4 13.4l4.2 4.2M30.4 30.4l4.2 4.2M13.4 34.6l4.2-4.2M30.4 17.6l4.2-4.2" /></g></svg>
  ),
  Growth: (
    <svg viewBox="0 0 48 48" className="bi bi-growth"><path d="M8 38h32" /><path className="bi-line" d="M10 32l9-9 7 6 12-14" /><path d="M32 15h6v6" /></svg>
  ),
}

// Brand building: the pipeline lights up step by step, a comet travels along the line, cards lift when active.
export default function Brand() {
  const ref = useRef()
  const inView = useInView(ref, { margin: '-20% 0px' })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (!inView || paused) return
    const t = setInterval(() => setActive((a) => (a + 1) % brandSteps.length), 1800)
    return () => clearInterval(t)
  }, [inView, paused])

  const progress = (active + 0.5) / brandSteps.length

  return (
    <section id="brand" className="brand container" ref={ref}>
      <SectionHeading eyebrow="Brand building" title={<>From a logo to a <span className="is-lemon">brand people remember</span>.</>}>
        I don't just make one reel or one website. I build the whole brand: how it looks, what it posts, where it lives
        online and the automation that keeps it running.
      </SectionHeading>
      <div className="brand-flow" onPointerLeave={() => setPaused(false)}>
        <div className="brand-track" aria-hidden="true">
          <motion.div className="brand-fill" animate={{ scaleX: progress }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
          <motion.div className="brand-comet" animate={{ left: `${progress * 100}%` }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} />
        </div>
        {brandSteps.map((s, i) => (
          <motion.div
            key={s.title}
            className={`brand-step is-${s.color} ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
            initial={{ opacity: 0, y: 40, rotateX: -20 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            onPointerEnter={() => { setPaused(true); setActive(i) }}
          >
            <span className="brand-node">{i + 1}</span>
            <div className="brand-icon">{icons[s.title]}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
