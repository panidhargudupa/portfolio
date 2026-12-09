import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const text =
  "Hi, I'm Paniii. I turn raw footage into scroll-stopping stories, design visuals that sell, build the websites that hold it all together, and automate the rest with AI."
const highlight = new Set(['scroll-stopping', 'stories,', 'visuals', 'websites', 'AI.'])

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <motion.span style={{ opacity }} className={highlight.has(children) ? 'is-hl' : undefined}>
      {children}{' '}
    </motion.span>
  )
}

// Apple-style text that lights up word by word as you scroll.
export default function Statement() {
  const ref = useRef()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <section className="statement" ref={ref}>
      <p className="statement-text">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
        ))}
      </p>
    </section>
  )
}
