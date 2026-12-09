// PGU monogram (Panidhar G Udupa): lemon tile, charcoal letters, lavender underline like a timeline clip.
export default function Logo({ size = 34 }) {
  return (
    <svg className="logo-mark" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <rect width="48" height="48" rx="13" fill="#FFF21A" />
      <text x="24" y="28.5" textAnchor="middle" fontFamily="'Space Grotesk', system-ui, sans-serif" fontWeight="700" fontSize="17" letterSpacing="-0.5" fill="#171717">PGU</text>
      <rect x="11" y="33" width="26" height="4" rx="2" fill="#A66BFF" />
    </svg>
  )
}
