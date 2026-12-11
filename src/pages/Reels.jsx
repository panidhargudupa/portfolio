import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import Logo from '../components/Logo'
import SpaceBackground from '../components/SpaceBackground'
import VideoSlot from '../components/VideoSlot'
import { profile } from '../data/profile'
import { reels } from '../data/reels'
import { clients } from '../data/work'
import { useReducedMotion } from '../hooks/useMedia'

const ease = [0.16, 1, 0.3, 1]
const PAGE = 8
const asset = (p) => (p && !/^https?:|^\//.test(p) ? import.meta.env.BASE_URL + p : p)

// Back goes to the exact spot on the home page the visitor came from (the reels section).
function goBack(e) {
  const home = import.meta.env.BASE_URL
  let sameSite = false
  try { sameSite = document.referrer && new URL(document.referrer).origin === location.origin } catch { /* ignore */ }
  if (sameSite && history.length > 1) {
    e.preventDefault()
    history.back()
  } else {
    e.currentTarget.href = `${home}#work`
  }
}

export default function Reels() {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState('all')
  const [shown, setShown] = useState(PAGE)
  const list = useMemo(() => (filter === 'all' ? reels : reels.filter((r) => r.clientId === filter)), [filter])
  const visible = list.slice(0, shown)
  const pick = (id) => { setFilter(id); setShown(PAGE) }

  return (
    <>
      <SpaceBackground reduced={reduced} />
      <header className="reels-top">
        <a className="reels-back" href={`${import.meta.env.BASE_URL}#work`} onClick={goBack}>
          <span className="reels-back-arrow" aria-hidden="true">←</span> <Logo size={28} /> <span>Back</span>
        </a>
      </header>
      <main className="reels-page container">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
          The full work gallery
        </motion.p>
        <motion.h1 className="reels-title" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 1, ease }}>
          All <span className="is-lemon">reels</span><span className="is-lavender">.</span>
        </motion.h1>
        <motion.p className="lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
          Promos, event films and personal experiments. Every edit, one place.
        </motion.p>

        <div className="reels-filters" role="tablist" aria-label="Filter by client">
          {[{ id: 'all', client: 'All' }, ...clients].map((c) => (
            <button key={c.id} type="button" role="tab" aria-selected={filter === c.id} className={filter === c.id ? 'is-active' : ''} onClick={() => pick(c.id)}>
              {c.client}
            </button>
          ))}
        </div>

        <motion.ul className="reels-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((r, i) => (
              <motion.li
                key={r.id}
                className="reel-card"
                layout
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, delay: (i % PAGE) * 0.05, ease }}
              >
                <VideoSlot src={asset(r.video)} poster={asset(r.poster)} ratio="9 / 16" accent={r.accent} label="Reel placeholder" link={r.link} />
                <div className="reel-meta">
                  <h3>{r.title}</h3>
                  <p>{r.client}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="reels-more">
          {shown < list.length ? (
            <button type="button" className="btn btn--big" onClick={() => setShown((n) => n + PAGE)}>
              Load more <span className="reels-count">{list.length - shown} left</span>
            </button>
          ) : (
            <a className="btn btn--big btn--ghost" href={profile.socials.instagramEdits.url} target="_blank" rel="noreferrer">
              More on {profile.socials.instagramEdits.label} ↗
            </a>
          )}
        </div>
      </main>
    </>
  )
}
