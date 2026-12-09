import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { education, experience } from '../data/experience'
import { profile } from '../data/profile'

function ExperienceCard({ j, i }) {
  return (
    <Reveal delay={i * 0.08} className={`exp-card ${j.current ? 'is-current' : ''}`}>
      <div className="exp-side">
        {j.logo ? (
          <span className="exp-logo"><img src={import.meta.env.BASE_URL + j.logo} alt={`${j.company} logo`} width="104" height="104" loading="lazy" /></span>
        ) : (
          <span className="exp-mono" aria-hidden="true">{j.company.replace(/[^A-Za-z ]/g, '').split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
        )}
        <span className="exp-when">{j.when}</span>
        {j.current && <span className="now-pill"><i /> Currently here</span>}
      </div>
      <div className="exp-body">
        <p className="exp-company">{j.company} <span>· {j.place}</span></p>
        <h4>{j.role}</h4>
        <ul className="exp-points">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </Reveal>
  )
}

function EducationCard({ e, i }) {
  return (
    <Reveal delay={i * 0.08} className="edu-card">
      <svg className="edu-cap" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /><path d="M22 9v6" />
      </svg>
      <span className="edu-year">{e.when}</span>
      <h4>{e.degree}</h4>
      <p className="edu-school">{e.school}</p>
      {e.note && <p className="edu-note">{e.note}</p>}
    </Reveal>
  )
}

export default function About() {
  return (
    <section id="about" className="about container">
      <div className="about-top">
        <Reveal className="about-photo">
          <img src={profile.photo} alt={profile.name} loading="lazy" width="460" height="460" />
        </Reveal>
        <SectionHeading eyebrow="About" title={<>Editor at heart. <span className="is-lavender">Engineer</span> by training.</>}>
          I'm {profile.name}, but everyone calls me {profile.nickname}. I spend most of my day in timelines and artboards,
          building brands in Mysuru and beyond. My MCA means I can also build the website, the app or the automation behind them.
        </SectionHeading>
      </div>

      <div className="cv-block">
        <Reveal as="h3" className="cv-title"><span className="cv-icon is-lemon-bg"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></svg></span> Work experience</Reveal>
        <div className="exp-list">
          {experience.map((j, i) => <ExperienceCard key={j.company} j={j} i={i} />)}
        </div>
      </div>

      <div className="cv-block">
        <Reveal as="h3" className="cv-title"><span className="cv-icon is-lavender-bg"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" /></svg></span> Education</Reveal>
        <div className="edu-grid">
          {education.map((e, i) => <EducationCard key={e.degree} e={e} i={i} />)}
        </div>
      </div>
    </section>
  )
}
