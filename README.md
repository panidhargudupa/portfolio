# Panidhar G Udupa · Portfolio

Personal brand site for Paniii: video editor, creative designer, digital marketer and developer.
Built with React, Vite, Three.js (react-three-fiber), Framer Motion and Lenis smooth scrolling.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

Deploys to Vercel as-is (framework preset: Vite).

## Where to edit things

All content lives in `src/data/`, so you rarely need to touch components:

| File | What it controls |
| --- | --- |
| `profile.js` | Name, email, socials, **WhatsApp number** (used by every Let's talk button) and **résumé link** (button appears when filled in) |
| `work.js` | Showreel and creative work by client. Set `video: '/videos/file.mp4'` to replace a placeholder |
| `services.js` | Services list, including AI automation (no pricing on purpose) |
| `brand.js` | Brand building steps |
| `projects.js` | Dev projects and GitHub links |
| `tools.js` | Toolkit logo tiles (creative tools + code) |
| `experience.js` | Work experience and education (shown separately) |
| `music.js` | Background music tracks and volume. Built-in ambient tracks work with no files; add your own MP3s in `public/music` |
| `testimonials.js` | Add quotes and the Testimonials section shows up automatically |

### Adding real videos

1. Export a compressed MP4 (H.264, ~1080p for the showreel, 1080x1920 for reels, a few MB each).
2. Put it in `public/videos/` (create the folder).
3. Set the `video` (and optional `poster` image) field in `src/data/work.js`.

Videos autoplay muted when on screen and pause when off screen.

## Pages

- `index.html` – the portfolio
- `work.html` – full work gallery (shows "Coming soon" for now, `src/pages/ComingSoon.jsx`). `vercel.json` serves it at `/work`.

## Structure

```
src/
  App.jsx            page layout
  data/              all editable content
  sections/          one component per page section
  components/        shared UI (Nav, Reveal, VideoSlot, Marquee…)
  three/             WebGL: floating editor props in space (hero) and the timeline-to-code morph (lazy-loaded)
  hooks/             smooth scroll, media queries, shared scroll state
  styles/globals.css theme tokens and styles
```

Theme colors: Lemon `#FFF21A`, Charcoal `#171717`, Electric Lavender `#A66BFF`. Dark space theme by default with a light mode toggle (remembered per visitor).

Tool logos for code tools come from [Simple Icons](https://simpleicons.org) (CC0).

Performance: the 3D scenes load in its own chunk after the text, uses lower detail on phones,
pauses when the tab is hidden, and respects "reduce motion" settings.
