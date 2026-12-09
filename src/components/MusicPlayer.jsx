import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { musicSettings, tracks } from '../data/music'
import { createAmbient } from '../lib/ambient'

const PREF = 'paniii-music' // remembers (for this visit only) if the visitor turned music off

/*
  Floating music button (bottom-left). Hover (or tap on phones) to open the mini player.
  Music tries to start as soon as the page opens. Browsers often block sound until the visitor interacts,
  so if it is blocked it starts on the first click / tap / key press instead. Pauses when the tab is hidden.
*/
export default function MusicPlayer() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)
  const [volume, setVolume] = useState(musicSettings.volume)
  const [hint, setHint] = useState(false)
  const audio = useRef(null) // <audio> for file tracks
  const ctx = useRef(null) // Web Audio for ambient tracks
  const master = useRef(null)
  const ambient = useRef(null)
  const closeTimer = useRef(null)
  const track = tracks[index]

  const ensureCtx = () => {
    if (!ctx.current) {
      const AC = window.AudioContext || window.webkitAudioContext
      ctx.current = new AC()
      master.current = ctx.current.createGain()
      master.current.gain.value = volume
      master.current.connect(ctx.current.destination)
    }
    if (ctx.current.state === 'suspended') ctx.current.resume()
    return ctx.current
  }

  const stopAll = () => {
    ambient.current?.stop()
    ambient.current = null
    audio.current?.pause()
  }

  const start = useCallback((i) => {
    const t = tracks[i]
    stopAll()
    if (t.ambient) {
      const c = ensureCtx()
      ambient.current = createAmbient(c, master.current, t.ambient)
    } else if (t.src) {
      const a = audio.current
      a.src = import.meta.env.BASE_URL + t.src
      a.volume = volume
      a.play().catch(() => setPlaying(false))
    }
    setPlaying(true)
  }, [volume]) // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => {
    if (playing) {
      stopAll()
      setPlaying(false)
      try { sessionStorage.setItem(PREF, 'off') } catch { /* ignore */ }
    } else {
      start(index)
      try { sessionStorage.removeItem(PREF) } catch { /* ignore */ }
    }
  }
  const skip = (dir) => {
    const i = (index + dir + tracks.length) % tracks.length
    setIndex(i)
    if (playing) start(i)
  }

  // Start right away if the browser allows it, otherwise on the first interaction anywhere.
  useEffect(() => {
    let off = false
    try { off = sessionStorage.getItem(PREF) === 'off' } catch { /* ignore */ }
    if (!musicSettings.autoplay || off) return
    let started = false
    const events = ['pointerdown', 'keydown', 'touchstart']
    const remove = () => events.forEach((ev) => window.removeEventListener(ev, go))
    const begin = () => { started = true; setHint(false); start(0); remove() }
    const go = (e) => {
      if (started || e.target.closest?.('.music')) return // the player handles its own clicks
      begin()
    }
    events.forEach((ev) => window.addEventListener(ev, go, { passive: true }))

    // Try immediate autoplay: allowed when the browser trusts the site (e.g. returning visitors).
    const AC = window.AudioContext || window.webkitAudioContext
    if (AC) {
      const probe = new AC()
      probe.resume().then(() => {
        if (probe.state === 'running' && !started) {
          ctx.current = probe
          master.current = probe.createGain()
          master.current.gain.value = musicSettings.volume
          master.current.connect(probe.destination)
          begin()
        } else probe.close()
      }).catch(() => probe.close())
    }
    let hideT
    const t = setTimeout(() => {
      if (started) return
      setHint(true)
      hideT = setTimeout(() => setHint(false), 7000) // don't sit over content forever
    }, 4200)
    return () => { clearTimeout(t); clearTimeout(hideT); remove() }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (master.current) master.current.gain.value = volume
    if (audio.current) audio.current.volume = volume
  }, [volume])

  // Pause when the tab is hidden, resume when back.
  useEffect(() => {
    const onVis = () => {
      if (!playing) return
      if (document.hidden) {
        ctx.current?.suspend()
        audio.current?.pause()
      } else {
        ctx.current?.resume()
        if (audio.current?.src && !tracks[index].ambient) audio.current.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [playing, index])

  const show = () => { clearTimeout(closeTimer.current); setOpen(true); setHint(false) }
  const hide = () => { closeTimer.current = setTimeout(() => setOpen(false), 350) }

  return (
    <div className="music" onPointerEnter={(e) => e.pointerType === 'mouse' && show()} onPointerLeave={(e) => e.pointerType === 'mouse' && hide()}>
      <audio ref={audio} onEnded={() => skip(1)} preload="none" />
      <AnimatePresence>
        {open && (
          <motion.div
            className="music-panel"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <div className="music-meta">
              <span className={`music-disc ${playing ? 'is-spinning' : ''}`} aria-hidden="true" />
              <div>
                <strong>{track.title}</strong>
                <span>{track.artist}</span>
              </div>
            </div>
            <div className="music-controls">
              <button onClick={() => skip(-1)} aria-label="Previous track">
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
              </button>
              <button className="music-play" onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
                {playing ? (
                  <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M6 5h4v14H6zM14 5h4v14h-4z" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M7 5v14l12-7z" /></svg>
                )}
              </button>
              <button onClick={() => skip(1)} aria-label="Next track">
                <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
              </button>
            </div>
            <label className="music-volume">
              <span className="sr-only">Volume</span>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9z" /></svg>
              <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => setVolume(Number(e.target.value))} />
            </label>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {hint && !open && !playing && (
          <motion.span className="music-hint" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
            Tap anywhere to turn on music ♪
          </motion.span>
        )}
      </AnimatePresence>
      <button
        className={`music-btn ${playing ? 'is-playing' : ''}`}
        aria-label={playing ? 'Music playing. Open music player' : 'Open music player'}
        aria-expanded={open}
        onClick={(e) => { if (e.nativeEvent.pointerType !== 'mouse') setOpen((o) => !o); else toggle() }}
      >
        <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      </button>
    </div>
  )
}
