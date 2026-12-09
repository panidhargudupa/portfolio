import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { brandSteps } from '../data/brand'

// Brand building: the services as one connected pipeline. The line draws itself as you scroll.
export default function Brand() {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  return (
    <section id="brand" className="brand container" ref={ref}>
      <SectionHeading eyebrow="Brand building" title={<>From a logo to a <span className="is-lemon">brand people remember</span>.</>}>
        I don't just make one reel or one website. I build the whole brand: how it looks, what it posts, where it lives
        online and the automation that keeps it running.
      </SectionHeading>
      <div className="brand-flow">
        <svg className="brand-line" viewBox="0 0 1000 4" preserveAspectRatio="none" aria-hidden="true">
          <motion.line x1="0" y1="2" x2="1000" y2="2" style={{ pathLength: draw }} />
        </svg>
        {brandSteps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08} className={`brand-step is-${s.color}`}>
            <span className="brand-node">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
