import Reveal from './Reveal'
import SplitReveal from './SplitReveal'

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <header className="section-heading">
      <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>
      <SplitReveal as="h2">{title}</SplitReveal>
      {children && <Reveal as="p" delay={0.1} className="lead">{children}</Reveal>}
    </header>
  )
}
