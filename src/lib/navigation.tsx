'use client'

import { usePathname, useRouter } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useStore } from './store'

/**
 * Navegación optimista: al tocar un enlace el menú se marca enseguida y, si la pantalla de destino
 * trae datos, aparece como esqueleto y recién ahí "carga". Las demás entran directo.
 */
type Navigation = {
  /** La ruta que se está mostrando: la de destino mientras carga. */
  path: string
  /** Se está yendo a una pantalla con datos: se muestra su esqueleto. */
  loading: boolean
  navigate: (href: string) => void
}

// Los datos de la demo son locales y llegarían al instante. Esta espera imita la consulta a un
// servidor y deja ver el esqueleto. Con datos reales, se reemplaza por esa consulta.
const MIN_LOADING = 600

const Context = createContext<Navigation | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [pending, setPending] = useState<string | null>(null)
  const hash = useRef('')
  const { role, cart, owned } = useStore()

  // Solo esperan las pantallas que van a consultar un servidor, y solo si hay algo que consultar.
  const section = pending?.split('/')[2]
  const loading =
    section === 'courses' ||
    (section === 'cart' && cart.length > 0) ||
    (section === 'my-courses' && !!role && owned.size > 0) ||
    (section === 'admin' && role === 'admin')

  useEffect(() => {
    if (loading) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [loading, pending])

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href)
      // En la misma pantalla (un ancla, por ejemplo) no hay nada que cargar.
      if (url.pathname !== (pending ?? window.location.pathname)) {
        hash.current = url.hash.slice(1)
        setPending(url.pathname)
      }
      router.push(url.pathname + url.search + url.hash)
    },
    [pending, router],
  )

  // Los enlaces de Next ya navegan solos: acá solo se adelanta la pantalla. Los <a> comunes
  // (como los de las migas de pan) se llevan por el router para no recargar todo el sitio.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element).closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.target || anchor.hasAttribute('download') || anchor.origin !== window.location.origin) return
      if (anchor.getAttribute('href')!.startsWith('#')) return
      const handled = event.defaultPrevented
      // Para cuando llega este clic, Next puede haber cambiado ya la dirección: se compara con lo que se ve.
      if (anchor.pathname !== (pending ?? pathname)) {
        hash.current = anchor.hash.slice(1)
        setPending(anchor.pathname)
      }
      if (!handled) {
        event.preventDefault()
        router.push(anchor.pathname + anchor.search + anchor.hash)
      }
    }
    // Atrás y adelante del navegador no pasan por el esqueleto.
    const onPop = () => setPending(null)
    window.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    return () => {
      window.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPop)
    }
  }, [pathname, pending, router])

  useEffect(() => {
    if (!pending) {
      if (hash.current) document.getElementById(hash.current)?.scrollIntoView()
      hash.current = ''
      return
    }
    // Si la ruta no llega nunca, no se queda el esqueleto para siempre.
    const timer = window.setTimeout(() => setPending(null), pathname !== pending ? 10000 : loading ? MIN_LOADING : 0)
    return () => window.clearTimeout(timer)
  }, [pending, pathname, loading])

  const value = useMemo(() => ({ path: pending ?? pathname, loading, navigate }), [pending, pathname, loading, navigate])
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export function useNavigation() {
  const value = useContext(Context)
  if (!value) throw new Error('useNavigation necesita <NavigationProvider>')
  return value
}
