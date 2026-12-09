export default function Marquee({ items, reverse = false, variant = 'lemon' }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee marquee--${variant}`} aria-label={items.join(', ')}>
      <div className={`marquee-track ${reverse ? 'is-reverse' : ''}`} aria-hidden="true">
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t}<span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
