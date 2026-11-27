'use client'

// Un esqueleto por pantalla. Repiten las mismas cajas y grillas que la pantalla real, y usan los
// datos que ya se conocen (cuántas materias, cuántas unidades) para ocupar el mismo lugar.
import type { ReactNode } from 'react'
import { Skeleton } from '@blossomui/react/skeleton'
import { ACADEMY } from '@/lib/academy'
import { dictionaries, type Lang } from '@/lib/i18n'
import { SCHOOLS } from '@/lib/schools'
import { useStore, type LiveCourse } from '@/lib/store'

const wrap = 'mx-auto w-full max-w-6xl px-4'
const card = 'rounded-3xl border border-line bg-card'
const schools = ['frontend', 'backend', 'tools'] as const

const times = <T,>(count: number, render: (index: number) => T) => Array.from({ length: count }, (_, index) => render(index))

/** Un renglón de texto: `box` es el alto del renglón real y `bar` el ancho de la barra. */
function Line({ box = 'h-6', bar = 'w-full', light = false }: { box?: string; bar?: string; light?: boolean }) {
  return (
    <div className={`flex items-center ${box}`}>
      <Skeleton className={`h-[65%] ${bar} ${light ? '!bg-white/25' : ''}`} />
    </div>
  )
}

const Block = ({ className }: { className: string }) => <Skeleton rounded="xl" className={className} />

function Header({ eyebrow, text, gradient = 'from-[#0d3b26] via-[#15693f] to-[#2f9e55]' }: { eyebrow?: boolean; text?: boolean; gradient?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-b-[2.5rem] bg-gradient-to-br text-white ${gradient}`}>
      <span aria-hidden className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[24px] border-white/15" />
      <div className={`${wrap} relative flex flex-col gap-2 py-10`}>
        {eyebrow && <Skeleton className="h-7 w-32 !bg-white/25" />}
        <Line box="h-10 sm:h-12" bar="w-2/3 max-w-md" light />
        {text && <Line box="h-7" bar="w-full max-w-xl" light />}
      </div>
    </div>
  )
}

function Catalog({ courses }: { courses: LiveCourse[] }) {
  const published = courses.filter((c) => c.published)
  return (
    <>
      <Header text />
      <div className={`${wrap} grid gap-10 py-10 lg:grid-cols-[16rem_1fr] lg:items-start`}>
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-card p-5">
          {times(3, (i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Line box="h-5" bar="w-20" />
              <Block className="h-[2.6rem] w-full" />
            </div>
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-10">
          {schools.map((school) => (
            <div key={school} className="flex flex-col">
              <Skeleton className="mb-2 h-10 w-52" />
              {published.filter((c) => c.category === school).map((c) => (
                <div key={c.slug} className="grid gap-2 border-b border-line py-5 sm:grid-cols-[5rem_1fr_auto] sm:gap-5">
                  <Skeleton className="h-6 w-14" />
                  <div className="flex flex-col gap-1">
                    <Line box="h-7" bar="w-3/5" />
                    <Line bar="w-11/12" />
                    <Line box="h-5" bar="w-1/2" />
                  </div>
                  <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                    <Line box="h-8" bar="w-20" />
                    <Skeleton className="h-6 w-24" />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function Course({ course }: { course: LiveCourse }) {
  const requires = ACADEMY[course.slug].requires
  return (
    <>
      <Header eyebrow text gradient={SCHOOLS[course.category].gradient} />
      <div className={`${wrap} py-8`}>
        <Line box="h-5" bar="w-64" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <div className="border-b-2 border-line pb-2">
                <Line box="h-8" bar="w-48" />
              </div>
              {course.syllabus.map((module, i) => (
                <div key={i} className="grid gap-2 border-b border-line pb-4 sm:grid-cols-[8rem_1fr]">
                  <Line box="h-5" bar="w-20" />
                  <div>
                    <Line box="h-7" bar="w-1/2" />
                    <div className="mt-2 pl-5">
                      {module.lessons.map((lesson) => <Line key={lesson.es} bar="w-2/3" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <Line box="h-8" bar="w-40" />
              {requires.length ? (
                <div className="flex flex-wrap gap-3">
                  {requires.map((slug) => <Block key={slug} className="h-[2.6rem] w-56" />)}
                </div>
              ) : (
                <Line bar="w-24" />
              )}
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-line bg-card p-5">
              <Skeleton className="h-16 w-16 shrink-0" />
              <div className="flex-1">
                <Line box="h-5" bar="w-20" />
                <Line box="h-8" bar="w-48" />
                <Line bar="w-40" />
              </div>
            </div>
          </div>
          <div className={`${card} flex flex-col overflow-hidden`}>
            <div className="bg-brand px-5 py-3">
              <Line box="h-7" bar="w-40" light />
            </div>
            <div className="px-5">
              {times(6, (i) => (
                <div key={i} className="flex justify-between border-b border-line py-2.5">
                  <Line bar="w-20" />
                  <Line bar="w-32" />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-4 p-5">
              <div className="flex items-center justify-between">
                <Line bar="w-16" />
                <Line box="h-10" bar="w-28" />
              </div>
              <div>
                <Line box="h-5" bar="w-44" />
                <Skeleton className="mt-1 h-4 w-full" />
              </div>
              <Block className="h-12 w-full" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function Cart({ count }: { count: number }) {
  return (
    <>
      <Header />
      <div className={`${wrap} grid gap-10 py-10 lg:grid-cols-[1.4fr_1fr] lg:items-start`}>
        <div className="border-t-2 border-line">
          {times(count, (i) => (
            <div key={i} className="flex items-center gap-4 border-b border-line py-4">
              <Line box="h-5" bar="w-16" />
              <div className="flex-1">
                <Line box="h-7" bar="w-56 max-w-full" />
                <Line bar="w-44 max-w-full" />
              </div>
              <Block className="h-10 w-10" />
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-card p-6">
          <Line box="h-8" bar="w-48" />
          <div className="flex items-center justify-between border-b border-line pb-3">
            <Line bar="w-24" />
            <Line box="h-9" bar="w-24" />
          </div>
          {times(2, (i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <Line box="h-5" bar="w-32" />
              <Block className="h-[2.6rem] w-full" />
            </div>
          ))}
          <Block className="h-12 w-full" />
        </div>
      </div>
    </>
  )
}

const Metrics = ({ count, className }: { count: number; className: string }) => (
  <div className={`grid gap-4 ${className}`}>
    {times(count, (i) => (
      <div key={i} className={`${card} flex items-center gap-4 p-5`}>
        <Block className="h-12 w-12 shrink-0 !rounded-2xl" />
        <div className="flex-1">
          <Line box="h-9" bar="w-20" />
          <Line box="h-5" bar="w-32 max-w-full" />
        </div>
      </div>
    ))}
  </div>
)

const Box = ({ children }: { children: ReactNode }) => (
  <div className={`${card} flex min-w-0 flex-col gap-4 p-5`}>
    <Line box="h-7" bar="w-48" />
    {children}
  </div>
)

const Tabs = ({ count }: { count: number }) => (
  <div className="flex gap-1 overflow-hidden">
    {times(count, (i) => <Block key={i} className="h-9 w-24 shrink-0" />)}
  </div>
)

function Campus({ mine }: { mine: number }) {
  return (
    <>
      <Header eyebrow text />
      <div className={`${wrap} py-8`}>
        <Tabs count={6} />
        <div className="mt-4 flex flex-col gap-5">
          <Metrics count={3} className="sm:grid-cols-3" />
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <Box>
              <Block className="h-44 w-full !rounded-2xl" />
              {times(mine, (i) => (
                <div key={i}>
                  <Line box="h-5" bar="w-40" />
                  <Skeleton className="mt-1 h-4 w-full" />
                </div>
              ))}
            </Box>
            <Box>
              <Skeleton className="mx-auto h-28 w-52 !rounded-b-none" />
            </Box>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <Box>
              <div className="grid grid-cols-2 gap-3">
                {times(5, (i) => <Block key={i} className="h-24 !rounded-2xl" />)}
              </div>
            </Box>
            <Box>
              {times(mine, (i) => (
                <div key={i}>
                  <Line bar="w-56 max-w-full" />
                  <Line box="h-5" bar="w-40" />
                </div>
              ))}
            </Box>
          </div>
        </div>
      </div>
    </>
  )
}

function Admin({ courses }: { courses: LiveCourse[] }) {
  return (
    <>
      <Header text />
      <div className={`${wrap} py-8`}>
        <div className="flex flex-col-reverse gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs count={6} />
          <Block className="h-[2.9rem] w-60" />
        </div>
        <div className="mt-4 flex flex-col gap-5">
          <Metrics count={4} className="sm:grid-cols-2 lg:grid-cols-4" />
          <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <Box>
              <Block className="h-[16rem] w-full !rounded-2xl" />
            </Box>
            <Box>
              <Skeleton className="h-44 w-44" />
              {times(3, (i) => <Line key={i} box="h-5" bar="w-44" />)}
            </Box>
          </div>
          <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <Box>
              {courses.map((c) => <Skeleton key={c.slug} className="h-6 w-full" />)}
            </Box>
            <Box>
              <Block className="h-20 w-full" />
              <Block className="h-20 w-full" />
            </Box>
          </div>
        </div>
      </div>
    </>
  )
}

/** Esqueleto de las pantallas que traen datos; la portada y el ingreso no lo necesitan. */
export function RouteSkeleton({ path }: { path: string }) {
  const { courses, cart, owned } = useStore()
  const [, locale, section, slug] = path.split('/')
  const lang: Lang = locale === 'en' ? 'en' : 'es'
  const course = courses.find((item) => item.slug === slug)
  const content =
    section === 'courses' ? (course ? <Course course={course} /> : <Catalog courses={courses} />)
    : section === 'cart' ? <Cart count={cart.length || 1} />
    : section === 'my-courses' ? <Campus mine={owned.size || 2} />
    : <Admin courses={courses} />
  return (
    <div role="status" aria-busy="true" data-skeleton={section}>
      <span className="sr-only">{dictionaries[lang].loading}</span>
      <div aria-hidden>{content}</div>
    </div>
  )
}
