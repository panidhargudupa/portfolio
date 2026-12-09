// App icons redrawn as SVG so they stay sharp and need no image downloads.

export function DaVinciLogo({ size = 92 }) {
  // Three glossy petals (blue, yellow-green, red) meeting in the middle, on a dark navy tile.
  const petal = 'M0 -4 C 9 -10 11 -26 0 -36 C -11 -26 -9 -10 0 -4 Z'
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id="dv-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f4f78" />
          <stop offset="1" stopColor="#14243a" />
        </linearGradient>
        <radialGradient id="dv-blue" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#bfe6ff" />
          <stop offset="0.45" stopColor="#4fb2f5" />
          <stop offset="1" stopColor="#1a5fcf" />
        </radialGradient>
        <radialGradient id="dv-yellow" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fbffc4" />
          <stop offset="0.45" stopColor="#e3ee3c" />
          <stop offset="1" stopColor="#9fb21b" />
        </radialGradient>
        <radialGradient id="dv-red" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffc9c9" />
          <stop offset="0.45" stopColor="#f04a55" />
          <stop offset="1" stopColor="#b51d33" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="url(#dv-bg)" />
      <g transform="translate(50 54)">
        <path d={petal} fill="url(#dv-blue)" />
        <path d={petal} fill="url(#dv-yellow)" transform="rotate(-120)" />
        <path d={petal} fill="url(#dv-red)" transform="rotate(120)" />
      </g>
    </svg>
  )
}

export function EditsLogo({ size = 92 }) {
  // Black tile, gradient bracket on each side and a white bar in the middle (like a playhead).
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <defs>
        <linearGradient id="ed-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff4b6e" />
          <stop offset="0.5" stopColor="#e84bb8" />
          <stop offset="1" stopColor="#8a4dff" />
        </linearGradient>
        <linearGradient id="ed-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb52e" />
          <stop offset="0.6" stopColor="#ff7a2f" />
          <stop offset="1" stopColor="#ff4b6e" />
        </linearGradient>
        <linearGradient id="ed-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#bdbdbd" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="#0a0a0a" />
      <path d="M46 22 H34 a12 12 0 0 0 -12 12 v32 a12 12 0 0 0 12 12 h12" fill="none" stroke="url(#ed-left)" strokeWidth="7" strokeLinecap="round" />
      <path d="M69 22 a12 12 0 0 1 10 12 v32 a12 12 0 0 1 -10 12" fill="none" stroke="url(#ed-right)" strokeWidth="7" strokeLinecap="round" />
      <line x1="58" y1="18" x2="58" y2="82" stroke="url(#ed-mid)" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}
