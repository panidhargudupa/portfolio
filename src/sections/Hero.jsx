import { motion, useScroll, useTransform } from 'framer-motion'
import { lazy, Suspense, useRef } from 'react'
import { profile, whatsappUrl } from '../data/profile'
import { scrollTo } from '../hooks/useSmoothScroll'
import WhatsAppIcon from '../components/WhatsAppIcon'

const HeroScene = lazy(() => import('../three/HeroScene'))
const ease = [0.16, 1, 0.3, 1]

const features = [
  { label: 'Video Editing', icon: <path d="M4 6h11v12H4zM15 10l5-3v10l-5-3" /> },
  { label: 'Design & Brand', icon: <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" /> },
  { label: 'Web & AI', icon: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" /> },
]

export default function Hero({ ready, mobile, reduced }) {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const show = ready ? 'show' : 'hide'
  const v = (d) => ({ hide: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 1, delay: d, ease } } })

  return (
    <section id="top" className="hero" ref={ref}>
      <Suspense fallback={null}>
        <HeroScene mobile={mobile} reduced={reduced} />
      </Suspense>
      <motion.div className="hero-inner" style={{ y, opacity }}>
        <motion.p className="hero-eyebrow" variants={v(0)} initial="hide" animate={show}>
          <span className="eyebrow-line" /> {profile.name} · {profile.location}
        </motion.p>
        <h1 className="hero-title">
          <span className="line-mask">
            <motion.span className="line" initial={{ y: '110%' }} animate={ready ? { y: '0%' } : {}} transition={{ duration: 1.1, delay: 0.1, ease }}>
              Brands,
            </motion.span>
          </span>
          <span className="line-mask">
            <motion.span className="line hl-lemon" initial={{ y: '110%' }} animate={ready ? { y: '0%' } : {}} transition={{ duration: 1.1, delay: 0.22, ease }}>
              Edited.
            </motion.span>
          </span>
        </h1>
        <motion.p className="hero-sub" variants={v(0.4)} initial="hide" animate={show}>
          Video editing, design, websites and AI automation that make people stop scrolling and start buying.
        </motion.p>
        <motion.div className="hero-ctas" variants={v(0.5)} initial="hide" animate={show}>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn">
            <WhatsAppIcon /> Let's talk <span aria-hidden="true">→</span>
          </a>
          <a href="#work" className="btn btn--ghost" onClick={(e) => { e.preventDefault(); scrollTo('#work') }}>See my work</a>
        </motion.div>
        <motion.ul className="hero-features" variants={v(0.65)} initial="hide" animate={show}>
          {features.map((f) => (
            <li key={f.label}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{f.icon}</svg>
              <span>{f.label}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>
      <div className="scroll-hint" aria-hidden="true"><span /></div>
    </section>
  )
}
