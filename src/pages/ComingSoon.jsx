import { motion } from 'framer-motion'
import Logo from '../components/Logo'
import SpaceBackground from '../components/SpaceBackground'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useMedia'

const ease = [0.16, 1, 0.3, 1]

// Full work gallery page. Shows "coming soon" until the videos are ready.
export default function ComingSoon() {
  const reduced = useReducedMotion()
  const home = import.meta.env.BASE_URL
  return (
    <>
      <SpaceBackground reduced={reduced} />
      <main className="soon">
        <a className="soon-back" href={home}><Logo size={30} /> <span>← Back to portfolio</span></a>
        <motion.div className="soon-reel" initial={{ scale: 0.6, opacity: 0, rotate: -30 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: 1.2, ease }} aria-hidden="true">
          <span className="soon-ring" />
          <span className="soon-ring is-2" />
          <span className="soon-core">▶</span>
        </motion.div>
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9, ease }}>
          The full work gallery
        </motion.p>
        <motion.h1 className="soon-title" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 1, ease }}>
          Coming <span className="is-lemon">soon</span><span className="is-lavender">.</span>
        </motion.h1>
        <motion.p className="lead soon-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 1 }}>
          I'm putting together every reel, promo and design in one place. Until then, the latest edits are on Instagram.
        </motion.p>
        <motion.div className="soon-ctas" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9, ease }}>
          <a className="btn" href={profile.socials.instagramEdits.url} target="_blank" rel="noreferrer">See {profile.socials.instagramEdits.label} ↗</a>
          <a className="btn btn--ghost" href={home}>Back home</a>
        </motion.div>
      </main>
    </>
  )
}
