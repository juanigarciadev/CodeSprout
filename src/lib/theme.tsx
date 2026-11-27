'use client'

import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { THEME_KEY as KEY } from './themeScript'

export type Theme = 'light' | 'dark' | 'system'
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect
const Context = createContext<{ theme: Theme; setTheme: (theme: Theme) => void } | null>(null)

/**
 * Claro, oscuro o según el sistema. Al cambiar de idioma Next redibuja <html> y se pierde la clase "dark",
 * así que se vuelve a poner antes de pintar.
 */
export function ThemeProvider({ lang, children }: { lang: string; children: ReactNode }) {
  const [theme, setState] = useState<Theme | null>(null)

  useBeforePaint(() => {
    const saved = localStorage.getItem(KEY)
    setState(saved === 'light' || saved === 'dark' ? saved : 'system')
  }, [])

  useBeforePaint(() => {
    if (!theme) return
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => document.documentElement.classList.toggle('dark', theme === 'dark' || (theme === 'system' && system.matches))
    apply()
    system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [theme, lang])

  const setTheme = (next: Theme) => {
    setState(next)
    try {
      localStorage.setItem(KEY, next)
    } catch {
      // Sin almacenamiento, la elección dura lo que la pestaña.
    }
  }

  return <Context.Provider value={{ theme: theme ?? 'system', setTheme }}>{children}</Context.Provider>
}

export function useTheme() {
  const value = useContext(Context)
  if (!value) throw new Error('useTheme necesita ThemeProvider')
  return value
}
