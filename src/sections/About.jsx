import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { education, experience } from '../data/experience'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="about container">
      <div className="about-top">
        <Reveal className="about-photo">
          <img src={profile.photo} alt={profile.name} loading="lazy" width="460" height="460" onError={(e) => { e.currentTarget.style.display = 'none' }} />
          <span className="about-photo-fallback" aria-hidden="true">P</span>
        </Reveal>
        <div>
          <SectionHeading eyebrow="About" title={<>Editor at heart. <span className="hl-lavender">Engineer</span> by training.</>}>
            I'm {profile.name}, but everyone calls me {profile.nickname}. I spend most of my day in timelines and artboards,
            building brands in Mysuru and beyond. My MCA means I can also build the website, the app or the automation behind them.
          </SectionHeading>
        </div>
      </div>

      <div className="cv-grid">
        <div>
          <Reveal as="h3" className="cv-title"><span className="cv-icon is-lemon-bg">◆</span> Work experience</Reveal>
          <ol className="timeline">
            {experience.map((j, i) => (
              <Reveal as="li" key={j.company} delay={i * 0.08} className="timeline-item">
                <span className="timeline-when">{j.when}{j.current && <em className="now-pill">Now</em>}</span>
                <h4>{j.role}</h4>
                <p className="timeline-place">{j.company} · {j.place}</p>
                <ul className="cv-points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            ))}
          </ol>
        </div>
        <div>
          <Reveal as="h3" className="cv-title"><span className="cv-icon is-lavender-bg">●</span> Education</Reveal>
          <ol className="timeline timeline--edu">
            {education.map((e, i) => (
              <Reveal as="li" key={e.degree} delay={i * 0.08} className="timeline-item">
                <span className="timeline-when">{e.when}</span>
                <h4>{e.degree}</h4>
                <p className="timeline-place">{e.school}</p>
                {e.note && <p className="timeline-note">{e.note}</p>}
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
