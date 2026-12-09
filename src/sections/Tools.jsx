import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { creativeTools, devTools } from '../data/tools'
import { DaVinciLogo, EditsLogo } from '../components/AppLogos'

const pop = {
  hidden: { opacity: 0, scale: 0.4, rotateY: 90, y: 40 },
  show: (i) => ({ opacity: 1, scale: 1, rotateY: 0, y: 0, transition: { type: 'spring', stiffness: 160, damping: 16, delay: i * 0.08 } }),
}

function CreativeTile({ t, i }) {
  return (
    <motion.li className="tool-tile" custom={i} variants={pop} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-10%' }}
      whileHover={{ y: -10, rotate: i % 2 ? 3 : -3, scale: 1.05 }}>
      <div className={`tool-icon ${t.logo ? 'is-logo' : ''}`} style={{ background: t.bg, color: t.fg, animationDelay: `${i * -0.7}s` }}>
        {t.logo === 'davinci' && <DaVinciLogo />}
        {t.logo === 'edits' && <EditsLogo />}
        {t.badge && <span className="tool-badge">{t.badge}</span>}
        {t.capcut && (
          <svg viewBox="0 0 48 48" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
            <path d="M8 14l16 8 16-8M8 34l16-8 16 8" /><path d="M8 14v20M40 14v20" />
          </svg>
        )}
      </div>
      <strong>{t.name}</strong>
      <span>{t.maker}</span>
    </motion.li>
  )
}

export default function Tools() {
  return (
    <section id="tools" className="tools container">
      <SectionHeading eyebrow="Toolkit" title={<>The tools behind <span className="is-lavender">the work</span>.</>} />
      <ul className="tool-grid">
        {creativeTools.map((t, i) => <CreativeTile key={t.name} t={t} i={i} />)}
      </ul>
      <p className="eyebrow tools-sub">And for code</p>
      <ul className="dev-grid">
        {devTools.map((t, i) => (
          <motion.li key={t.name} className="dev-chip" custom={i * 0.5} variants={pop} initial="hidden" whileInView="show" viewport={{ once: true }}
            style={{ '--brand': t.hex }}>
            <svg viewBox="0 0 24 24" width="20" height="20"><path d={t.path} fill="currentColor" /></svg>
            {t.name}
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
