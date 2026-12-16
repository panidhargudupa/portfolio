import { useEffect } from 'react'
import Lenis from 'lenis'
import { ScrollTrigger } from '../lib/gsap'

let lenisInstance = null
export const scrollTo = (target) => {
  if (lenisInstance) lenisInstance.scrollTo(target, { offset: -40 })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}

export function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenisInstance = lenis
    lenis.on('scroll', ScrollTrigger.update) // keep GSAP ScrollTrigger in step with Lenis smooth scrolling
    let raf
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisInstance = null
    }
  }, [enabled])
}
