import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { testimonials } from '../data/testimonials'

// Renders nothing until testimonials are added in src/data/testimonials.js.
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="testimonials container">
      <SectionHeading eyebrow="Kind words" title="What clients say." />
      <div className="quote-grid">
        {testimonials.map((t, i) => (
          <Reveal as="figure" key={i} delay={i * 0.06} className="quote">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption><strong>{t.name}</strong>{t.role && <span> · {t.role}</span>}</figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
