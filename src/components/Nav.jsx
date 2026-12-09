import { useEffect, useState } from 'react'
import { profile, whatsappUrl } from '../data/profile'
import { scrollTo } from '../hooks/useSmoothScroll'
import ThemeToggle from './ThemeToggle'
import Logo from './Logo'

const links = [
  ['Work', '#work'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Tools', '#tools'],
  ['About', '#about'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    scrollTo(href)
  }

  return (
    <nav className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#top" className="nav-logo" onClick={(e) => go(e, '#top')} aria-label={profile.name}>
        <Logo />
        <span>{profile.nickname}</span>
      </a>
      <div className="nav-links">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={(e) => go(e, href)}>{label}</a>
        ))}
      </div>
      <div className="nav-right">
        <ThemeToggle />
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn--small nav-cta">Let's talk</a>
        <button className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
    </nav>
  )
}
