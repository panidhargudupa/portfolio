import { useEffect, useRef } from 'react'

/*
  Full-page space background on a 2D canvas (cheap, works on phones):
  - calm stars that float slowly (a little parallax when you scroll)
  - some stars twinkle: they fade in, glow, fade out and reappear somewhere else
  - shooting stars streak diagonally across the sky every few seconds
  Dark theme only.
*/
const COLORS = ['255,255,255', '255,255,255', '255,255,255', '255,242,26', '166,107,255']

export default function SpaceBackground({ reduced }) {
  const ref = useRef()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, dpr = 1, raf = 0
    let scrollY = window.scrollY
    const small = window.innerWidth < 768
    const stars = []
    const shooting = []
    let nextShot = performance.now() + 1200

    const make = (twinkle) => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() < 0.85 ? 0.4 + Math.random() * 0.8 : 1.2 + Math.random() * 0.9,
      depth: 0.2 + Math.random() * 0.8, // parallax + drift speed
      c: COLORS[(Math.random() * COLORS.length) | 0],
      base: 0.35 + Math.random() * 0.55,
      twinkle,
      phase: Math.random() * Math.PI * 2,
      life: Math.random(), // for twinkling stars: 0..1 cycle of fade in / out
      span: 3 + Math.random() * 5, // seconds per cycle
    })
    const count = small ? 160 : 320
    for (let i = 0; i < count; i++) stars.push(make(i % 4 === 0))

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const onScroll = () => { scrollY = window.scrollY }
    window.addEventListener('scroll', onScroll, { passive: true })

    let last = performance.now()
    const frame = (t) => {
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t
      ctx.clearRect(0, 0, w, h)
      if (document.documentElement.dataset.theme === 'light') { raf = requestAnimationFrame(frame); return }

      for (const s of stars) {
        if (!reduced) {
          s.x += dt * 0.004 * s.depth // slow sideways float
          s.phase += dt * (0.8 + s.depth)
          if (s.x > 1.02) s.x = -0.02
        }
        let a = s.base * (0.75 + 0.25 * Math.sin(s.phase))
        if (s.twinkle && !reduced) {
          s.life += dt / s.span
          if (s.life >= 1) { Object.assign(s, make(true), { life: 0 }) } // vanish, reappear elsewhere
          a = Math.sin(s.life * Math.PI) * 0.95 // fade in -> glow -> fade out
        }
        const y = (((s.y * h - scrollY * 0.05 * s.depth) % h) + h) % h
        const x = s.x * w
        ctx.globalAlpha = a
        ctx.fillStyle = `rgb(${s.c})`
        ctx.beginPath()
        ctx.arc(x, y, s.r, 0, Math.PI * 2)
        ctx.fill()
        if (s.twinkle && a > 0.6) {
          // little cross-shaped sparkle at the peak
          ctx.globalAlpha = (a - 0.6) * 1.5
          ctx.fillRect(x - s.r * 4, y - 0.4, s.r * 8, 0.8)
          ctx.fillRect(x - 0.4, y - s.r * 4, 0.8, s.r * 8)
        }
      }
      ctx.globalAlpha = 1

      // shooting stars: diagonal streaks across the sky
      if (!reduced && t > nextShot) {
        const dir = Math.random() < 0.5 ? 1 : -1
        const speed = 700 + Math.random() * 500 // px per second
        const angle = (25 + Math.random() * 20) * (Math.PI / 180)
        shooting.push({
          x: dir > 0 ? Math.random() * w * 0.6 : w * (0.4 + Math.random() * 0.6),
          y: Math.random() * h * 0.5,
          vx: Math.cos(angle) * speed * dir,
          vy: Math.sin(angle) * speed,
          life: 1,
          len: 120 + Math.random() * 120,
          c: Math.random() < 0.5 ? '255,242,26' : '200,170,255',
        })
        nextShot = t + 1800 + Math.random() * 3500
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const s = shooting[i]
        s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 0.9
        const n = Math.hypot(s.vx, s.vy)
        const tx = s.x - (s.vx / n) * s.len, ty = s.y - (s.vy / n) * s.len
        const g = ctx.createLinearGradient(s.x, s.y, tx, ty)
        g.addColorStop(0, `rgba(255,255,255,${s.life})`)
        g.addColorStop(0.15, `rgba(${s.c},${s.life * 0.8})`)
        g.addColorStop(1, `rgba(${s.c},0)`)
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke()
        ctx.fillStyle = `rgba(255,255,255,${s.life})`
        ctx.beginPath(); ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2); ctx.fill()
        if (s.life <= 0 || s.x < -300 || s.x > w + 300 || s.y > h + 300) shooting.splice(i, 1)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame) }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [reduced])

  return <canvas ref={ref} className="space-bg" aria-hidden="true" />
}
