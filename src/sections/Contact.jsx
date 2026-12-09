import Reveal from '../components/Reveal'
import { profile } from '../data/profile'

export default function Contact() {
  const { socials } = profile
  const subject = encodeURIComponent('Project enquiry')
  return (
    <section id="contact" className="contact container">
      <Reveal as="p" className="eyebrow">Contact</Reveal>
      <Reveal as="h2" className="contact-title">
        Let's make something people <span className="is-lemon">stop scrolling</span> for.
      </Reveal>
      <Reveal className="contact-actions" delay={0.1}>
        <a className="btn btn--big" href={`mailto:${profile.email}?subject=${subject}`}>{profile.email}</a>
        {profile.whatsapp && (
          <a className="btn btn--ghost btn--big" href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a>
        )}
        {profile.resumeUrl && (
          <a className="btn btn--ghost btn--big" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé</a>
        )}
      </Reveal>
      <Reveal className="socials" delay={0.15}>
        {[
          ['Edits', socials.instagramEdits],
          ['Instagram', socials.instagram],
          ['LinkedIn', socials.linkedin],
          ['GitHub', socials.github],
        ].map(([name, s]) => (
          <a key={name} href={s.url} target="_blank" rel="noreferrer" className="social">
            <span>{name}</span>
            <strong>{s.label} ↗</strong>
          </a>
        ))}
      </Reveal>
    </section>
  )
}
