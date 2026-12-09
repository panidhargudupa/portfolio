import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer container">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>Cut, designed & coded in {profile.location.split(',')[0]}.</span>
    </footer>
  )
}
