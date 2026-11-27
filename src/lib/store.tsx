'use client'

// Estado de la demo, guardado en el navegador de cada visitante: así cualquiera puede probar el panel de
// administración sin tocar lo que ven los demás. El login es simulado a propósito y no protege nada.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { COURSES, type Course } from './courses'

export type Role = 'student' | 'admin'
export type Order = { id: string; date: string; name: string; email: string; items: { slug: string; price: number }[]; total: number; demo?: boolean }
type Override = Partial<{ price: number; seats: number; published: boolean }>
type State = { role: Role | null; overrides: Record<string, Override>; cart: string[]; orders: Order[]; done: Record<string, string[]>; news: string[] }
export type LiveCourse = Course & { published: boolean }

const KEY = 'codesprout-demo-v1'
const empty: State = { role: null, overrides: {}, cart: [], orders: [], done: {}, news: [] }

type Store = {
  /** Falso hasta leer el navegador: evita mostrar datos que después cambian. */
  ready: boolean
  role: Role | null
  courses: LiveCourse[]
  cart: LiveCourse[]
  orders: Order[]
  owned: Set<string>
  login: (role: Role) => void
  logout: () => void
  addToCart: (slug: string) => void
  removeFromCart: (slug: string) => void
  /** Descuenta un cupo por curso y guarda la orden. Devuelve null si algo se quedó sin cupo. */
  purchase: (buyer: { name: string; email: string }) => Order | null
  update: (slug: string, change: Override) => void
  /** Anula una inscripción y devuelve las vacantes. */
  cancelOrder: (id: string) => void
  /** Agrega inscripciones ficticias para ver el tablero con datos. */
  seed: () => void
  /** Anuncios propios que se suman a la cinta del sitio. */
  news: string[]
  addNews: (text: string) => void
  removeNews: (text: string) => void
  /** Clases completadas de cada materia. */
  done: Record<string, string[]>
  toggleLesson: (slug: string, lesson: string) => void
  reset: () => void
}

const Context = createContext<Store | null>(null)

const SAMPLE_NAMES = ['Ana Ríos', 'Bruno Paz', 'Carla Núñez', 'Diego Sosa', 'Elena Mora', 'Facundo Gil', 'Greta Luna', 'Hugo Vera', 'Inés Soto', 'Julián Roa']

/** Inscripciones inventadas, repartidas en los últimos seis meses. */
function sampleOrders(courses: LiveCourse[], current: State['overrides']) {
  const overrides = { ...current }
  const seats = new Map(courses.map((course) => [course.slug, course.seats]))
  const orders: Order[] = []
  for (let i = 0; i < 24; i++) {
    const name = SAMPLE_NAMES[(i * 7) % SAMPLE_NAMES.length]
    const picked = [courses[(i * 3) % courses.length], ...(i % 3 === 0 ? [courses[(i * 5 + 1) % courses.length]] : [])]
    const items = [...new Set(picked)].filter((course) => (seats.get(course.slug) ?? 0) > 1)
    if (!items.length) continue
    for (const course of items) {
      seats.set(course.slug, seats.get(course.slug)! - 1)
      overrides[course.slug] = { ...overrides[course.slug], seats: seats.get(course.slug)! }
    }
    const date = new Date()
    date.setMonth(date.getMonth() - (5 - Math.floor(i / 4)), 3 + ((i * 5) % 22))
    orders.push({
      id: `CS-DEMO${String(Date.now() % 1000)}${i}`,
      date: date.toISOString(),
      name,
      email: `${name.split(' ')[0].toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')}@ejemplo.test`,
      items: items.map((course) => ({ slug: course.slug, price: course.price })),
      total: items.reduce((sum, course) => sum + course.price, 0),
      demo: true,
    })
  }
  return { orders, overrides }
}

function load(): State {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    return saved ? { ...empty, ...saved } : empty
  } catch {
    return empty
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(empty)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setState(load())
    setReady(true)
    // Cambios hechos en otra pestaña.
    const sync = (event: StorageEvent) => event.key === KEY && setState(load())
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  const save = (next: State) => {
    setState(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      // Sin almacenamiento, los cambios duran lo que la pestaña.
    }
  }

  const courses = useMemo<LiveCourse[]>(
    () => COURSES.map((course) => ({ ...course, published: true, ...state.overrides[course.slug] })),
    [state.overrides],
  )
  const owned = useMemo(() => new Set(state.orders.filter((order) => !order.demo).flatMap((order) => order.items.map((item) => item.slug))), [state.orders])
  const cart = state.cart.flatMap((slug) => courses.find((course) => course.slug === slug) ?? [])

  const store: Store = {
    ready,
    role: state.role,
    courses,
    cart,
    orders: state.orders,
    owned,
    login: (role) => save({ ...state, role }),
    logout: () => save({ ...state, role: null }),
    addToCart: (slug) => !state.cart.includes(slug) && save({ ...state, cart: [...state.cart, slug] }),
    removeFromCart: (slug) => save({ ...state, cart: state.cart.filter((item) => item !== slug) }),
    purchase: (buyer) => {
      if (!cart.length || cart.some((course) => !course.published || course.seats < 1)) return null
      const order: Order = {
        id: `CS-${Date.now().toString(36).toUpperCase()}`,
        date: new Date().toISOString(),
        ...buyer,
        items: cart.map((course) => ({ slug: course.slug, price: course.price })),
        total: cart.reduce((sum, course) => sum + course.price, 0),
      }
      const overrides = { ...state.overrides }
      for (const course of cart) overrides[course.slug] = { ...overrides[course.slug], seats: course.seats - 1 }
      save({ ...state, overrides, cart: [], orders: [order, ...state.orders] })
      return order
    },
    update: (slug, change) => save({ ...state, overrides: { ...state.overrides, [slug]: { ...state.overrides[slug], ...change } } }),
    reset: () => save({ ...empty, role: state.role }),
    done: state.done,
    news: state.news,
    addNews: (text) => !state.news.includes(text) && save({ ...state, news: [...state.news, text] }),
    removeNews: (text) => save({ ...state, news: state.news.filter((item) => item !== text) }),
    cancelOrder: (id) => {
      const order = state.orders.find((item) => item.id === id)
      if (!order) return
      const overrides = { ...state.overrides }
      for (const { slug } of order.items) {
        const course = courses.find((item) => item.slug === slug)
        if (course) overrides[slug] = { ...overrides[slug], seats: course.seats + 1 }
      }
      save({ ...state, overrides, orders: state.orders.filter((item) => item.id !== id) })
    },
    seed: () => {
      const { orders, overrides } = sampleOrders(courses, state.overrides)
      save({ ...state, overrides, orders: [...state.orders, ...orders].sort((a, b) => b.date.localeCompare(a.date)) })
    },
    toggleLesson: (slug, lesson) => {
      const list = state.done[slug] ?? []
      const next = list.includes(lesson) ? list.filter((item) => item !== lesson) : [...list, lesson]
      save({ ...state, done: { ...state.done, [slug]: next } })
    },
  }

  return <Context.Provider value={store}>{children}</Context.Provider>
}

export function useStore() {
  const store = useContext(Context)
  if (!store) throw new Error('useStore necesita StoreProvider')
  return store
}
