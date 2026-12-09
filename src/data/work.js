import { profile } from './profile'

// Creative work, grouped by client.
// To show a real video: put the file in /public/videos and set `video: '/videos/name.mp4'`
// (optionally `poster: '/videos/name.jpg'`). Leave `video` empty to show the animated placeholder.
export const showreel = {
  title: 'Showreel 2026',
  video: '',
  poster: '',
  link: profile.socials.instagramEdits.url,
}

export const clients = [
  {
    id: 'bks',
    client: "BK'S Solutions",
    tagline: 'Brand content & digital marketing',
    services: ['Reels', 'Promo videos', 'Social creatives', 'Campaigns'],
    accent: '#FFF21A',
    video: '',
    poster: '',
    link: profile.socials.instagramEdits.url,
  },
  {
    id: 'nityotsava-cc',
    client: 'Nityotsava Convention Center',
    tagline: 'Event promos that fill the hall',
    services: ['Event reels', 'Posters', 'Venue walkthroughs'],
    accent: '#A66BFF',
    video: '',
    poster: '',
    link: profile.socials.instagramEdits.url,
  },
  {
    id: 'nityotsava-res',
    client: 'Nityotsava Residency',
    tagline: 'Hospitality stories, stay-worthy visuals',
    services: ['Property reels', 'Offer creatives', 'Social posts'],
    accent: '#FFF21A',
    video: '',
    poster: '',
    link: profile.socials.instagramEdits.url,
  },
  {
    id: 'personal',
    client: 'Personal edits',
    tagline: 'Experiments in rhythm, color and motion',
    services: ['Transitions', 'Color grading', 'Sound design'],
    accent: '#A66BFF',
    video: '',
    poster: '',
    link: profile.socials.instagramEdits.url,
  },
]
