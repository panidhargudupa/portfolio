import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading'
import VideoSlot from '../components/VideoSlot'
import { clients } from '../data/work'
import { profile } from '../data/profile'
import { useIsMobile } from '../hooks/useMedia'

function ClientCard({ c, i }) {
  return (
    <article className="client-card" style={{ '--accent': c.accent }}>
      <VideoSlot src={c.video} poster={c.poster} ratio="9 / 16" accent={c.accent} label="Reel placeholder" link={c.link} />
      <div className="client-meta">
        <span className="client-index">{String(i + 1).padStart(2, '0')}</span>
        <h3>{c.client}</h3>
        <p>{c.tagline}</p>
        <ul className="tags">{c.services.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </article>
  )
}

// Desktop: vertical scroll drives a horizontal gallery. Mobile: native swipe carousel.
export default function Work() {
  const mobile = useIsMobile()
  const ref = useRef()
  const track = useRef()
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useEffect(() => {
    const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth))
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [mobile])

  const heading = (
    <SectionHeading eyebrow="Creative work" title={<>Brands I've <span className="is-lemon">made move</span>.</>}>
      Reels, promos and campaign creatives for local businesses. Full edits live on{' '}
      <a href={profile.socials.instagramEdits.url} target="_blank" rel="noreferrer">{profile.socials.instagramEdits.label}</a>.
    </SectionHeading>
  )

  const more = (
    <a
      className="btn btn--big"
      href={`${import.meta.env.BASE_URL}work.html`}
      onClick={() => { try { sessionStorage.setItem('paniii-return-y', String(Math.round(window.scrollY))) } catch { /* ignore */ } }}
    >
      Look for more <span aria-hidden="true">→</span>
    </a>
  )

  if (mobile) {
    return (
      <section id="work" className="work work--mobile">
        <div className="container">{heading}</div>
        <div className="work-swipe">
          {clients.map((c, i) => <ClientCard key={c.id} c={c} i={i} />)}
        </div>
        <div className="container work-more">{more}</div>
      </section>
    )
  }

  return (
    <section id="work" className="work" ref={ref} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="work-sticky">
        <motion.div className="work-track" ref={track} style={{ x }}>
          <div className="work-intro">{heading}</div>
          {clients.map((c, i) => <ClientCard key={c.id} c={c} i={i} />)}
          <div className="work-end">{more}</div>
        </motion.div>
      </div>
    </section>
  )
}
