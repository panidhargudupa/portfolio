import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <header className="section-heading">
      <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>
      <Reveal as="h2" delay={0.05}>{title}</Reveal>
      {children && <Reveal as="p" delay={0.1} className="lead">{children}</Reveal>}
    </header>
  )
}
