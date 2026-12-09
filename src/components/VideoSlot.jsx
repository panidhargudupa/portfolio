import { useEffect, useRef } from 'react'

// Shows a real video when `src` is set, otherwise an animated placeholder linking to Instagram.
export default function VideoSlot({ src, poster, label = 'Video coming soon', link, ratio = '16 / 9', accent = '#FFF21A' }) {
  const ref = useRef()
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [src])

  if (src) {
    return (
      <div className="video-slot" style={{ aspectRatio: ratio }}>
        <video ref={ref} src={src} poster={poster || undefined} muted loop playsInline preload="metadata" />
      </div>
    )
  }

  return (
    <div className="video-slot is-placeholder" style={{ aspectRatio: ratio, '--accent': accent }}>
      <div className="placeholder-glow" />
      <div className="placeholder-grain" />
      <div className="placeholder-ui">
        <span className="play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
        <span className="placeholder-label">{label}</span>
        {link && (
          <a className="placeholder-link" href={link} target="_blank" rel="noreferrer">
            Watch on Instagram ↗
          </a>
        )}
      </div>
      <div className="timecode" aria-hidden="true">00:00:00:00</div>
    </div>
  )
}
