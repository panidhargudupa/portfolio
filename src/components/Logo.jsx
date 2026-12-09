// Brand mark: a play button made of a lemon circle and lavender wedge, like a timeline playhead.
export default function Logo({ size = 30 }) {
  return (
    <svg className="logo-mark" viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <rect width="40" height="40" rx="11" fill="var(--ink)" />
      <circle cx="20" cy="20" r="11" fill="#FFF21A" />
      <path d="M17 14.5v11l9-5.5z" fill="#A66BFF" />
    </svg>
  )
}
