import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import VideoSlot from '../components/VideoSlot'
import { showreel } from '../data/work'

// Pinned frame that grows to full width as you scroll, like a product reveal.
export default function Showreel() {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 0.6], [0.62, 1])
  const radius = useTransform(scrollYProgress, [0, 0.6], [40, 12])
  const frameY = useTransform(scrollYProgress, [0, 0.6], ['11svh', '0svh']) // starts below the title, never under it
  const titleY = useTransform(scrollYProgress, [0, 0.5], ['0%', '-60%'])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  return (
    <section id="showreel" className="showreel" ref={ref}>
      <div className="showreel-sticky">
        <motion.h2 className="showreel-title" style={{ y: titleY, opacity: titleOpacity }}>
          Show<span className="is-lemon">reel</span>
        </motion.h2>
        <motion.div className="showreel-frame" style={{ scale, y: frameY, borderRadius: radius }}>
          <VideoSlot src={showreel.video} poster={showreel.poster} label={`${showreel.title} · coming soon`} link={showreel.link} />
        </motion.div>
      </div>
    </section>
  )
}
