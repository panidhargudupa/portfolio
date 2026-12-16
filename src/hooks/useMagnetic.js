import { useEffect } from 'react'
import { gsap, prefersReducedMotion } from '../lib/gsap'

// GSAP quickTo: buttons lean toward the mouse and spring back when it leaves (mouse only, not touch).
export function useMagnetic(selector = '.btn') {
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const cleanups = []
    document.querySelectorAll(selector).forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        x((e.clientX - (r.left + r.width / 2)) * 0.25)
        y((e.clientY - (r.top + r.height / 2)) * 0.35)
      }
      const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' })
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) })
    })
    return () => cleanups.forEach((f) => f())
  }, [selector])
}
