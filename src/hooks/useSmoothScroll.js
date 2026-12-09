import { useEffect } from 'react'
import Lenis from 'lenis'
import { scrollState } from './scrollState'

let lenisInstance = null
export const scrollTo = (target) => {
  if (lenisInstance) lenisInstance.scrollTo(target, { offset: -40 })
  else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
}

export function useSmoothScroll(enabled) {
  useEffect(() => {
    const update = (scroll, limit, velocity = 0) => {
      scrollState.progress = limit > 0 ? scroll / limit : 0
      scrollState.velocity = velocity
    }
    if (!enabled) {
      const onScroll = () => update(window.scrollY, document.documentElement.scrollHeight - window.innerHeight)
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenisInstance = lenis
    lenis.on('scroll', (l) => update(l.scroll, l.limit, l.velocity))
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
