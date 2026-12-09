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
| `profile.js` | Name, email, socials, **WhatsApp number** and **résumé link** (buttons appear when filled in) |
| `work.js` | Showreel and creative work by client. Set `video: '/videos/file.mp4'` to replace a placeholder |
| `services.js` | Services list (no pricing on purpose) |
| `projects.js` | Dev projects and GitHub links |
| `tools.js` | Toolkit marquee |
| `journey.js` | About timeline |
| `testimonials.js` | Add quotes and the Testimonials section shows up automatically |

### Adding real videos

1. Export a compressed MP4 (H.264, ~1080p for the showreel, 1080x1920 for reels, a few MB each).
2. Put it in `public/videos/` (create the folder).
3. Set the `video` (and optional `poster` image) field in `src/data/work.js`.

Videos autoplay muted when on screen and pause when off screen.

## Structure

```
src/
  App.jsx            page layout
  data/              all editable content
  sections/          one component per page section
  components/        shared UI (Nav, Reveal, VideoSlot, Marquee…)
  three/             WebGL scene: fluid blob shader + particles (lazy-loaded)
  hooks/             smooth scroll, media queries, shared scroll state
  styles/globals.css theme tokens and styles
```

Theme colors: Lemon `#FFF21A`, Charcoal `#171717`, Electric Lavender `#A66BFF`.

Performance: the 3D scene loads in its own chunk after the text, uses lower detail on phones,
pauses when the tab is hidden, and respects "reduce motion" settings.
