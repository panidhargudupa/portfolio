import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { musicSettings } from '../data/music'

const ease = [0.76, 0, 0.24, 1]
// "Pani" stays, "dhar G Udupa" folds away, two extra "i"s pop in: Panidhar G Udupa -> Paniii.
const keep = 'Pani'
const fold = 'dhar G Udupa'

// Browsers only allow sound after the visitor taps/clicks once. If sound is already allowed
// (or the visitor turned music off), the intro leaves by itself; otherwise it ends on an
// "Enter" button, and that tap starts the music for everyone.
function soundAllowed() {
  try { if (sessionStorage.getItem('paniii-music') === 'off') return Promise.resolve(true) } catch { /* ignore */ }
  if (!musicSettings.autoplay) return Promise.resolve(true)
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return Promise.resolve(true)
  const probe = new AC()
  return Promise.race([probe.resume().then(() => probe.state === 'running'), new Promise((r) => setTimeout(() => r(false), 600))])
    .catch(() => false)
    .then((ok) => { probe.close().catch(() => {}); return ok })
}

export default function Loader({ onDone }) {
  const [stage, setStage] = useState(0) // 0 full name, 1 folding, 2 Paniii, 3 exit
  const [gate, setGate] = useState(false)
  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    let allowed = false
    soundAllowed().then((ok) => { allowed = ok })
    const t = [
      setTimeout(() => setStage(1), 1400),
      setTimeout(() => setStage(2), 2200),
      setTimeout(() => (allowed ? setStage(3) : setGate(true)), 3200),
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
                <span className="loader-eq" aria-hidden="true"><i /><i /><i /><i /></span>
                Enter
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
