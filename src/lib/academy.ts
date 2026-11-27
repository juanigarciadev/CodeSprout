// Datos académicos de cada curso: código, cursado, correlativas y docente. Los docentes son inventados.
import type { Lang } from './i18n'

export const TEACHERS = {
  vega: { name: 'Lucía Vega', role: { es: 'Interfaces y accesibilidad', en: 'Interfaces and accessibility' } },
  ferro: { name: 'Martín Ferro', role: { es: 'JavaScript y TypeScript', en: 'JavaScript and TypeScript' } },
  salas: { name: 'Nadia Salas', role: { es: 'Servidores y datos', en: 'Servers and data' } },
  quiroga: { name: 'Tomás Quiroga', role: { es: 'Prácticas de equipo', en: 'Team practices' } },
} as const

type CourseRecord = {
  code: string
  weeks: number
  /** Inicio de la próxima cohorte (AAAA-MM-DD). */
  start: string
  days: Record<Lang, string>
  teacher: keyof typeof TEACHERS
  requires: string[]
}

const mw = { es: 'Lunes y miércoles, 19 a 21 h', en: 'Mondays and Wednesdays, 7 to 9 pm' }
const tt = { es: 'Martes y jueves, 19 a 21 h', en: 'Tuesdays and Thursdays, 7 to 9 pm' }
const sat = { es: 'Sábados, 10 a 13 h', en: 'Saturdays, 10 am to 1 pm' }

export const ACADEMY: Record<string, CourseRecord> = {
  'html-css': { code: 'FE-101', weeks: 6, start: '2027-03-08', days: mw, teacher: 'vega', requires: [] },
  git: { code: 'HE-101', weeks: 4, start: '2027-03-13', days: sat, teacher: 'quiroga', requires: [] },
  javascript: { code: 'FE-102', weeks: 10, start: '2027-03-09', days: tt, teacher: 'ferro', requires: ['html-css'] },
  typescript: { code: 'FE-201', weeks: 7, start: '2027-05-17', days: mw, teacher: 'ferro', requires: ['javascript'] },
  react: { code: 'FE-202', weeks: 12, start: '2027-05-18', days: tt, teacher: 'vega', requires: ['javascript'] },
  node: { code: 'BE-201', weeks: 11, start: '2027-05-17', days: mw, teacher: 'salas', requires: ['javascript', 'git'] },
  nextjs: { code: 'FE-301', weeks: 9, start: '2027-08-09', days: mw, teacher: 'vega', requires: ['react', 'typescript'] },
  firebase: { code: 'BE-202', weeks: 6, start: '2027-08-10', days: tt, teacher: 'salas', requires: ['javascript'] },
  testing: { code: 'HE-301', weeks: 5, start: '2027-08-14', days: sat, teacher: 'quiroga', requires: ['react'] },
}

/** El plan sugerido, trimestre por trimestre. */
export const PLAN = [['html-css', 'git'], ['javascript'], ['typescript', 'react', 'node'], ['nextjs', 'firebase', 'testing']]

export const formatDate = (
  date: string,
  lang: Lang,
  options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' },
) =>
  new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-US', { ...options, timeZone: 'UTC' }).format(
    new Date(`${date.slice(0, 10)}T00:00:00Z`),
  )
