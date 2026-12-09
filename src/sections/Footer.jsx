import { profile } from '../data/profile'
import Logo from '../components/Logo'

export default function Footer() {
  return (
    <footer className="footer container">
      <span className="footer-brand"><Logo size={24} /> © {new Date().getFullYear()} {profile.name}</span>
      <span>Cut, designed & coded in {profile.location.split(',')[0]}.</span>
    </footer>
  )
}
