import { clients } from './work'

// Every reel shown on the "Look for more" page (work.html).
// To show a real video: put the file in /public/videos and set `video: 'videos/name.mp4'`
// (optionally `poster: 'videos/name.jpg'`). Leave `video` empty to show the animated placeholder.
// Add, remove or reorder entries freely: the page shows 8 at a time with a "Load more" button.
const plan = [
  ['bks', 'Brand promo'], ['nityotsava-cc', 'Wedding season promo'], ['nityotsava-res', 'Stay tour'], ['personal', 'Transition study'],
  ['bks', 'Product launch reel'], ['nityotsava-cc', 'Hall walkthrough'], ['nityotsava-res', 'Weekend offer'], ['personal', 'Color grade test'],
  ['bks', 'Client testimonial cut'], ['nityotsava-cc', 'Event highlights'], ['nityotsava-res', 'Room reveal'], ['personal', 'Beat-sync edit'],
  ['bks', 'Festive campaign'], ['nityotsava-cc', 'Decor showcase'], ['nityotsava-res', 'Morning at the residency'], ['personal', 'Sound design piece'],
  ['bks', 'Behind the scenes'], ['nityotsava-cc', 'Reception teaser'], ['nityotsava-res', 'Guest moments'], ['personal', 'Speed ramp edit'],
]

export const reels = plan.map(([clientId, title], i) => {
  const c = clients.find((x) => x.id === clientId)
  return {
    id: `reel-${i + 1}`,
    title,
    clientId,
    client: c.client,
    accent: c.accent,
    video: '',
    poster: '',
    link: c.link,
  }
})
