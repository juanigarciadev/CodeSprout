'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Alert } from '@blossomui/react/alert'
import { Avatar } from '@blossomui/react/avatar'
import { Breadcrumb } from '@blossomui/react/breadcrumb'
import { Button } from '@blossomui/react/button'
import { ProgressBar } from '@blossomui/react/progress-bar'
import { Check, ClipboardList } from 'lucide-react'
import { PageHeader } from './PageHeader'
import { SoldOut } from './SoldOut'
import { SuccessButton } from './SuccessButton'
import { ACADEMY, TEACHERS, formatDate } from '@/lib/academy'
import { dictionaries, price, type Lang } from '@/lib/i18n'
import { useNavigation } from '@/lib/navigation'
import { useStore } from '@/lib/store'
import { SCHOOLS } from '@/lib/schools'

export function CourseDetail({ lang, slug }: { lang: Lang; slug: string }) {
  const t = dictionaries[lang]
  const { courses, cart, owned, role, addToCart, ready } = useStore()
  const { navigate } = useNavigation()
  const course = courses.find((item) => item.slug === slug)
  // El aviso de éxito dura un momento y después queda el botón para ir a la inscripción.
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const timer = window.setTimeout(() => setAdded(false), 2000)
    return () => window.clearTimeout(timer)
  }, [added])

  if (!course || (ready && !course.published && role !== 'admin')) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Alert color="yellow" showIcon>{t.course.notFound}</Alert>
      </div>
    )
  }

  const record = ACADEMY[slug]
  const teacher = TEACHERS[record.teacher]
  const inCart = cart.some((item) => item.slug === slug)
  const taken = Math.max(0, Math.min(100, Math.round(((course.capacity - course.seats) / course.capacity) * 100)))
  const rows = [
    [t.course.code, record.code],
    [t.course.start, formatDate(record.start, lang)],
    [t.course.duration, t.course.weeks(record.weeks)],
    [t.course.load, t.course.hours(course.hours)],
    [t.course.schedule, record.days[lang]],
    [t.course.mode, t.course.online],
  ]

  return (
    <>
      <PageHeader gradient={SCHOOLS[course.category].gradient} eyebrow={`${record.code} · ${t.categories[course.category]}`} title={course.title[lang]} text={course.summary[lang]} />
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <Breadcrumb items={[{ label: t.nav.courses, href: `/${lang}/courses` }, { label: course.title[lang] }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          <div className="flex flex-col gap-10">
            <section className="flex flex-col gap-4">
              <h2 className="border-b-2 border-[var(--blossom-accent)] pb-2 text-2xl font-semibold">{t.course.syllabus}</h2>
              {course.syllabus.map((module, index) => (
                <div key={index} className="grid gap-2 border-b border-line pb-4 sm:grid-cols-[8rem_1fr]">
                  <p className="text-sm font-semibold uppercase tracking-widest text-pop">{t.course.unit(index + 1)}</p>
                  <div>
                    <h3 className="text-xl font-semibold">{module.title[lang]}</h3>
                    <ul className="mt-2 list-disc pl-5 text-muted">
                      {module.lessons.map((lesson) => (
                        <li key={lesson.es}>{lesson[lang]}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-2xl font-semibold">{t.course.requires}</h2>
              {record.requires.length ? (
                <ul className="flex flex-wrap gap-3">
                  {record.requires.map((required) => (
                    <li key={required}>
                      <Link href={`/${lang}/courses/${required}`} className="flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2 hover:border-pop">
                        <span className="font-mono text-xs text-pop">{ACADEMY[required].code}</span>
                        <span className="font-semibold">{courses.find((c) => c.slug === required)?.title[lang]}</span>
                        {owned.has(required) && <Check size={16} aria-hidden />}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">{t.course.none}</p>
              )}
            </section>

            <section className="flex items-center gap-4 rounded-xl border border-line bg-card p-5">
              <Avatar name={teacher.name} size="xl" />
              <div>
                <p className="text-sm uppercase tracking-widest text-pop">{t.course.teacher}</p>
                <p className="font-display text-2xl">{teacher.name}</p>
                <p className="text-muted">{teacher.role[lang]}</p>
              </div>
            </section>
          </div>

          <aside className="flex flex-col overflow-hidden rounded-3xl border border-line bg-card lg:sticky lg:top-20">
            <h2 className="bg-brand px-5 py-3 text-xl font-semibold text-white">{t.course.record}</h2>
            <dl className="px-5">
              {rows.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-line py-2.5">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-4 p-5">
              <div className="flex items-baseline justify-between">
                <span className="text-muted">{t.course.fee}</span>
                <span className="font-display text-4xl font-semibold">{price(course.price, lang)}</span>
              </div>
              <ProgressBar value={taken} label={`${t.course.occupancy} · ${t.course.seats(course.seats)}`} color="accent" />
              {ready && course.seats < 1 && !owned.has(slug) ? (
                <SoldOut lang={lang} slug={slug} />
              ) : added ? (
                <SuccessButton label={t.course.added} />
              ) : owned.has(slug) ? (
                <Button className="w-full" color="secondary" icon={<Check size={16} />} onClick={() => navigate(`/${lang}/my-courses`)}>
                  {t.course.owned}
                </Button>
              ) : (
                <Button
                  className="w-full"
                  color="accent"
                  size="lg"
                  icon={<ClipboardList size={18} />}
                  disabled={!ready || (!inCart && course.seats < 1)}
                  onClick={() => {
                    if (inCart) return navigate(`/${lang}/cart`)
                    addToCart(slug)
                    setAdded(true)
                  }}
                >
                  {inCart ? t.course.inCart : t.course.add}
                </Button>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
