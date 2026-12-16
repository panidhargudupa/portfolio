import Reveal from '../components/Reveal'
import SplitReveal from '../components/SplitReveal'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { profile, whatsappUrl } from '../data/profile'

export default function Contact() {
  const { socials } = profile
  const subject = encodeURIComponent('Project enquiry')
  return (
    <section id="contact" className="contact container">
      <Reveal as="p" className="eyebrow">Contact</Reveal>
      <SplitReveal as="h2" className="contact-title" by="chars">
        Let's make something people <span className="is-lemon">stop scrolling</span> for.
      </SplitReveal>
      <Reveal className="contact-actions" delay={0.1}>
        <a className="btn btn--big" href={whatsappUrl} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={22} /> Let's talk on WhatsApp
        </a>
        <a className="btn btn--ghost btn--big" href={`mailto:${profile.email}?subject=${subject}`}>{profile.email}</a>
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
