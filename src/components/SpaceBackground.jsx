import { useEffect, useRef } from 'react'

/*
  Full-page "flying through space" background on a 2D canvas (cheap, works on phones):
  stars rush towards you from the centre, stretch into streaks when you scroll fast,
  and a shooting star crosses the sky every few seconds. Dark theme only.
*/
const COLORS = ['255,255,255', '255,255,255', '255,255,255', '255,242,26', '166,107,255']

export default function SpaceBackground({ reduced }) {
  const ref = useRef()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, dpr = 1, raf = 0
    let speed = 0.0025 // base forward speed
    let boost = 0
    let lastY = window.scrollY
    const N = window.innerWidth < 768 ? 260 : 520
    const stars = []
    const shooting = []
    let nextShot = performance.now() + 1500

    const reset = (s, initial) => {
      s.x = (Math.random() * 2 - 1)
      s.y = (Math.random() * 2 - 1)
      s.z = initial ? Math.random() : 1
      s.pz = s.z
      s.c = COLORS[(Math.random() * COLORS.length) | 0]
    }
    for (let i = 0; i < N; i++) { const s = {}; reset(s, true); stars.push(s) }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onScroll = () => {
      const y = window.scrollY
      boost = Math.min(boost + Math.abs(y - lastY) * 0.00004, 0.03)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const project = (s, z) => {
      const k = 0.5 / z
      return [w / 2 + s.x * w * k * 0.5, h / 2 + s.y * h * k * 0.5]
    }

    const frame = (t) => {
      if (document.documentElement.dataset.theme === 'light') {
        ctx.clearRect(0, 0, w, h)
        raf = requestAnimationFrame(frame)
        return
      }
      ctx.clearRect(0, 0, w, h)
      boost *= 0.94
      const v = reduced ? 0 : speed + boost
      for (const s of stars) {
        s.pz = s.z
        s.z -= v
        if (s.z <= 0.02) { reset(s, false); continue }
        const [x, y] = project(s, s.z)
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) { reset(s, false); continue }
        const [px, py] = project(s, s.pz + v * 3) // tail
        const a = Math.min(1, (1 - s.z) * 1.4)
        const size = (1 - s.z) * 2.2 + 0.3
        ctx.strokeStyle = `rgba(${s.c},${a})`
        ctx.lineWidth = size
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(x, y)
        ctx.stroke()
      }

      // shooting stars
      if (!reduced && t > nextShot) {
        const fromLeft = Math.random() < 0.5
        shooting.push({
          x: fromLeft ? Math.random() * w * 0.4 : w * (0.6 + Math.random() * 0.4),
          y: Math.random() * h * 0.4,
          vx: (fromLeft ? 1 : -1) * (9 + Math.random() * 6),
          vy: 4 + Math.random() * 3,
          life: 1,
          c: Math.random() < 0.5 ? '255,242,26' : '200,170,255',
        })
        nextShot = t + 2500 + Math.random() * 4000
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const s = shooting[i]
        s.x += s.vx; s.y += s.vy; s.life -= 0.012
        const tx = s.x - s.vx * 14, ty = s.y - s.vy * 14
        const g = ctx.createLinearGradient(s.x, s.y, tx, ty)
        g.addColorStop(0, `rgba(255,255,255,${s.life})`)
        g.addColorStop(0.2, `rgba(${s.c},${s.life * 0.8})`)
        g.addColorStop(1, `rgba(${s.c},0)`)
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(tx, ty); ctx.stroke()
        if (s.life <= 0) shooting.splice(i, 1)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(frame)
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
