import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion'
import { lazy, Suspense, useRef } from 'react'
import { useInView } from '../hooks/useInView'
import { useTheme } from '../hooks/useTheme'

const EditCodeScene = lazy(() => import('../three/EditCodeScene'))

const captions = [
  { range: [0, 0.08, 0.26, 0.34], eyebrow: 'The timeline', title: <>I cut on the <span className="hl-lavender">timeline</span>.</> },
  { range: [0.34, 0.42, 0.58, 0.66], eyebrow: 'The morph', title: <>Clips become <span className="hl-lemon">code</span>.</> },
  { range: [0.66, 0.74, 0.98, 1], eyebrow: 'The product', title: <>Same rhythm. <span className="hl-lavender">Same craft.</span></> },
]

function Caption({ c, progress }) {
  const opacity = useTransform(progress, c.range, [0, 1, 1, 0])
  const y = useTransform(progress, [c.range[0], c.range[1]], [30, 0])
  return (
    <motion.div className="ec-caption" style={{ opacity, y }}>
      <p className="eyebrow">{c.eyebrow}</p>
      <h2>{c.title}</h2>
    </motion.div>
  )
}

// Pinned 3D scene: an editing timeline morphs into a code editor as you scroll.
export default function EditCode({ mobile }) {
  const ref = useRef()
  const progress = useRef(0)
  const [theme] = useTheme()
  const active = useInView(ref, '100px')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => { progress.current = v })
  const labelsOpacity = useTransform(scrollYProgress, [0.2, 0.35], [1, 0])
  const linesOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1])

  return (
    <section className="editcode" ref={ref} aria-label="Editing and coding">
      <div className="editcode-sticky">
        <div className="editcode-canvas">
          <Suspense fallback={null}>
            <EditCodeScene progress={progress} theme={theme} mobile={mobile} active={active} />
          </Suspense>
        </div>
        <motion.div className="ec-tracks" style={{ opacity: labelsOpacity }} aria-hidden="true">
          <span>V2</span><span>V1</span><span>A1</span><span>A2</span>
        </motion.div>
        <motion.div className="ec-filebar" style={{ opacity: linesOpacity }} aria-hidden="true">
          <span className="dot" /><span className="dot" /><span className="dot" /> brand.jsx
        </motion.div>
        <div className="ec-captions">
          {captions.map((c, i) => <Caption key={i} c={c} progress={scrollYProgress} />)}
        </div>
      </div>
    </section>
  )
}
