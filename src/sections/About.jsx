import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { journey } from '../data/journey'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="about container">
      <div className="about-grid">
        <div className="about-intro">
          <SectionHeading eyebrow="About" title={<>Editor at heart. <span className="is-lavender">Engineer</span> by training.</>} />
          <Reveal className="about-photo">
            <img src={profile.photo} alt={profile.name} loading="lazy" width="460" height="460" />
          </Reveal>
          <Reveal as="p" className="lead">
            I'm {profile.name}, currently {profile.current.replace('@', 'at')}. I spend most of my day in timelines and
            artboards, making content for brands in Mysuru and beyond. My MCA background means I can also build the
            site, the landing page or the tool behind it.
          </Reveal>
        </div>
        <ol className="timeline">
          {journey.map((j, i) => (
            <Reveal as="li" key={j.title} delay={i * 0.06} className="timeline-item">
              <span className="timeline-when">{j.when}</span>
              <h3>{j.title}</h3>
              <p className="timeline-place">{j.place}</p>
              <p>{j.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
