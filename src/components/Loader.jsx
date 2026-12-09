import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const ease = [0.76, 0, 0.24, 1]
// "Pani" stays, "dhar G Udupa" folds away, two extra "i"s pop in: Panidhar G Udupa -> Paniii.
const keep = 'Pani'
const fold = 'dhar G Udupa'

// The intro ends on a "Hit play" button: that click lets the browser play sound, so the music starts
// for every visitor, and the site opens.
export default function Loader({ onDone }) {
  const [stage, setStage] = useState(0) // 0 full name, 1 folding, 2 Paniii, 3 exit
  const [gate, setGate] = useState(false)
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    const t = [
      setTimeout(() => setStage(1), 1400),
      setTimeout(() => setStage(2), 2200),
      setTimeout(() => setGate(true), 3000),
    ]
    return () => { t.forEach(clearTimeout); document.documentElement.style.overflow = '' }
  }, [])
  const enter = () => setStage(3) // the tap itself also starts the music (MusicPlayer listens for it)
  useEffect(() => {
    if (stage === 3) document.documentElement.style.overflow = ''
  }, [stage])

  return (
    <AnimatePresence onExitComplete={onDone}>
      {stage < 3 && (
        <motion.div className="loader" initial={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.9, ease }}>
          <div className="loader-word" aria-label="Panidhar G Udupa">
            {keep.split('').map((c, i) => (
              <motion.span key={'k' + i} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: i * 0.04, ease }}>{c}</motion.span>
            ))}
            <motion.span
              className="loader-fold"
              initial={{ maxWidth: '12em', opacity: 1 }}
              animate={stage >= 1 ? { maxWidth: '0em', opacity: 0 } : { maxWidth: '12em', opacity: 1 }}
              transition={{ duration: 0.8, ease }}
            >
              {fold.split('').map((c, i) => (
                <motion.span key={'f' + i} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.16 + i * 0.03, ease }}>
                  {c === ' ' ? ' ' : c}
                </motion.span>
              ))}
            </motion.span>
            {[0, 1].map((i) => (
              <motion.span
                key={'i' + i}
                className="loader-i"
                initial={{ maxWidth: 0, opacity: 0, y: '-60%' }}
                animate={stage >= 2 ? { maxWidth: '1em', opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
              >
                i
              </motion.span>
            ))}
            <motion.span className="loader-dot" initial={{ scale: 0 }} animate={stage >= 2 ? { scale: 1 } : {}} transition={{ delay: 0.35, type: 'spring', stiffness: 400, damping: 14 }}>.</motion.span>
          </div>
          <motion.div className="loader-bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1, opacity: gate ? 0 : 1 }} transition={{ duration: 3.1, ease: 'easeInOut' }} />
          <AnimatePresence>
            {gate && (
              <motion.button
                type="button"
                className="loader-enter"
                onClick={enter}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }}
                autoFocus
              >
                <span className="loader-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg>
                </span>
                Enter the world
              </motion.button>
            )}
            {gate && (
              <motion.p key="tc" className="loader-tc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
                <span className="rec" /> 00:00:00:00 · best with sound on ♪
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
