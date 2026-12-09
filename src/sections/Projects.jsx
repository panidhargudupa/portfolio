import { useRef } from 'react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { projects } from '../data/projects'

function TiltCard({ children }) {
  const ref = useRef()
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${-py * 8}deg`)
    el.style.setProperty('--ry', `${px * 10}deg`)
    el.style.setProperty('--mx', `${(px + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(py + 0.5) * 100}%`)
  }
  const reset = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }
  return <div ref={ref} className="tilt" onPointerMove={onMove} onPointerLeave={reset}>{children}</div>
}

export default function Projects() {
  return (
    <section id="projects" className="projects container">
      <SectionHeading eyebrow="Development" title={<>And yes, <span className="is-lemon">I write code</span>.</>}>
        The extra edge: I can build the product, not just the promo. A few things I've shipped.
      </SectionHeading>
      <div className="project-grid">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <TiltCard>
              <article className="project-card">
                <div className="project-top">
                  <span>{p.kind}</span>
                  <span>{p.when}</span>
                </div>
                <h3>{p.title}</h3>
                {p.org && <p className="project-org">{p.org}</p>}
                <p>{p.text}</p>
                <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="project-links">
                  {p.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
                  ))}
                </div>
              </article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
