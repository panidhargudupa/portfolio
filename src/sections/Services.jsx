import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="services container">
      <SectionHeading eyebrow="What I do" title={<>One person. <span className="hl-lavender">Full pipeline.</span></>}>
        From the first frame to the final click: content that gets watched, and a website ready for the traffic.
      </SectionHeading>
      <div className="service-list">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.05} className="service">
            <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
