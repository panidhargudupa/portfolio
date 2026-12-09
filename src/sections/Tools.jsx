import Marquee from '../components/Marquee'
import { creativeTools, devTools } from '../data/tools'

export default function Tools() {
  return (
    <section className="tools" aria-label="Tools I use">
      <p className="eyebrow container">Toolkit</p>
      <Marquee items={creativeTools} variant="lemon" />
      <Marquee items={devTools} variant="lavender" reverse />
    </section>
  )
}
