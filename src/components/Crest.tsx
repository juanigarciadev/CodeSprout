import { useId } from 'react'

// Escudo de la academia: el brote sobre un blasón.
export function Crest({ className = 'h-11 w-11' }: { className?: string }) {
  // Cada escudo con su propio degradado: si compartieran identificador y el primero estuviera oculto, saldrían vacíos.
  const id = useId()
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f4a2f" />
          <stop offset="1" stopColor="#2f9e55" />
        </linearGradient>
      </defs>
      <path d="M24 2 43 8v17c0 11-8 17.5-19 21C13 42.5 5 36 5 25V8z" fill={`url(#${id})`} stroke="#bef264" strokeWidth="1.8" />
      <g fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 34V21" />
        <path d="M24 25c0-5-3.5-7-9-7 0 5 3.5 7 9 7z" />
        <path d="M24 21c0-5 3.5-8 9-8 0 5-3.5 8-9 8z" />
        <path d="M16 38h16" />
      </g>
    </svg>
  )
}
