import { useId } from 'react'

/** Medalla del cuadro de honor. Todo es un solo dibujo, así el texto nunca se desborda. */
export function Medal({ caption, className = '' }: { caption: string; className?: string }) {
  const gold = useId()
  // Borde festoneado: 24 círculos chicos alrededor del disco.
  const petals = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2
    return { x: Number((60 + Math.cos(angle) * 40).toFixed(2)), y: Number((52 + Math.sin(angle) * 40).toFixed(2)) }
  })
  return (
    <svg viewBox="0 0 120 142" role="img" aria-label={`Top 10 · ${caption}`} className={className}>
      <defs>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.5" stopColor="#d9a520" />
          <stop offset="1" stopColor="#a16207" />
        </linearGradient>
      </defs>
      {/* Cintas */}
      <path d="M38 80 22 134l17-6 10 13 14-52z" fill="#15693f" />
      <path d="M82 80l16 54-17-6-10 13-14-52z" fill="#0d3b26" />
      <g fill={`url(#${gold})`}>
        {petals.map((petal) => (
          <circle key={`${petal.x}-${petal.y}`} cx={petal.x} cy={petal.y} r="7" />
        ))}
        <circle cx="60" cy="52" r="42" />
      </g>
      <circle cx="60" cy="52" r="34" fill="#fdfbf3" stroke="#a16207" strokeWidth="1.5" />
      <path d="m60 23 3.2 6.6 7.2 1-5.2 5.1 1.2 7.2-6.4-3.4-6.4 3.4 1.2-7.2-5.2-5.1 7.2-1z" fill="#d9a520" />
      <text x="60" y="61" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0d3b26" style={{ fontFamily: 'var(--font-display), system-ui' }}>
        TOP 10
      </text>
      <text x="60" y="73" textAnchor="middle" fontSize="7.5" fontWeight="700" letterSpacing="0.6" fill="#a16207">
        {caption.toUpperCase()}
      </text>
    </svg>
  )
}
