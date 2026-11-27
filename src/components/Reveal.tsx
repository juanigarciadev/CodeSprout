'use client'

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  as?: ElementType
  /** Para escalonar elementos de una misma fila, en milisegundos. */
  delay?: number
  className?: string
  id?: string
  'aria-labelledby'?: string
}

/** Entra subiendo la primera vez que aparece en pantalla. Los estilos están en globals.css (.reveal). */
export function Reveal({ children, as: Tag = 'div', delay = 0, className = '', ...props }: Props) {
  const box = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    // Un margen negativo abajo: se anima cuando ya asomó un poco, no justo en el borde.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -60px 0px' },
    )
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag ref={box} {...props} style={{ '--delay': `${delay}ms` } as CSSProperties} className={`reveal ${seen ? 'is-seen' : ''} ${className}`}>
      {children}
    </Tag>
  )
}
