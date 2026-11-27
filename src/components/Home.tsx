'use client'

import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { Accordion } from '@blossomui/react/accordion'
import { Avatar } from '@blossomui/react/avatar'
import { Stepper } from '@blossomui/react/stepper'
import { ArrowRight } from 'lucide-react'
import { Certificate } from './Certificate'
import { Reveal } from './Reveal'
import { ACADEMY, PLAN, TEACHERS, formatDate } from '@/lib/academy'
import { dictionaries, type Lang } from '@/lib/i18n'
import { SCHOOLS } from '@/lib/schools'
import { useStore } from '@/lib/store'

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties
const wrap = 'mx-auto w-full max-w-6xl px-4'

function Section({ id, label, title, text, children }: { id?: string; label: string; title: string; text?: string; children: ReactNode }) {
  return (
    <section id={id} className={`${wrap} flex scroll-mt-16 flex-col gap-8 pt-20`}>
      <Reveal className="flex flex-col gap-2">
        <p className="eyebrow">{label}</p>
        <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
        {text && <p className="max-w-2xl text-lg text-muted">{text}</p>}
      </Reveal>
      {children}
    </section>
  )
}

export function Home({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const { courses } = useStore()
  const published = courses.filter((course) => course.published)
  const bySlug = (slug: string) => published.find((course) => course.slug === slug)
  const upcoming = [...published].sort((a, b) => ACADEMY[a.slug].start.localeCompare(ACADEMY[b.slug].start)).slice(0, 5)
  const stats = [
    [published.length, t.home.stats.courses],
    [published.reduce((sum, c) => sum + c.hours, 0), t.home.stats.hours],
    [Object.keys(TEACHERS).length, t.home.stats.teachers],
    [30, t.home.stats.size],
  ] as const

  return (
    <>
      <section>
        <div className="relative overflow-hidden rounded-b-[2.5rem] bg-gradient-to-br from-[#0d3b26] via-[#15693f] to-[#2f9e55] text-white">
          <span aria-hidden className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-lime/25 blur-2xl" />
          <span aria-hidden className="absolute -right-10 -top-16 h-72 w-72 rounded-full border-[28px] border-white/10" />
          <span aria-hidden className="absolute bottom-8 left-1/2 h-24 w-24 rotate-12 rounded-3xl bg-white/10" />
        <div className={`${wrap} relative grid items-center gap-12 py-14 lg:grid-cols-[1.25fr_1fr] lg:py-20`}>
          <div className="flex flex-col items-start gap-6">
            <p style={delay(0)} className="rise w-fit rounded-full bg-lime px-4 py-1.5 text-sm font-bold text-[#1a2e05]">{t.home.open(formatDate('2027-03-08', lang, { day: 'numeric', month: 'long' }))}</p>
            <h1 style={delay(80)} className="rise text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">{t.home.title}</h1>
            <p style={delay(160)} className="rise max-w-xl text-xl text-white/85">{t.home.text}</p>
            <div style={delay(240)} className="rise flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href={`/${lang}/courses`} className="flex items-center justify-center gap-2 rounded-full bg-lime px-7 py-3.5 font-bold text-[#1a2e05] shadow-lg transition hover:-translate-y-0.5">
                {t.home.browse} <ArrowRight size={18} aria-hidden />
              </Link>
              <a href="#plan" className="flex items-center justify-center rounded-full border-2 border-white/60 px-7 py-3.5 font-bold transition hover:bg-white/10">
                {t.home.plan}
              </a>
            </div>
          </div>
          <div aria-hidden style={delay(300)} className="rise mx-auto w-full max-w-lg rotate-3">
            <Certificate lang={lang} name={t.home.sample} course={published[0]?.title[lang] ?? ''} detail={t.academy} />
          </div>
        </div>
        </div>
        <dl className={`${wrap} relative z-10 -mt-6 grid grid-cols-2 gap-3 md:grid-cols-4`}>
          {stats.map(([value, label], index) => (
            <Reveal
              key={label}
              delay={index * 90}
              className={`rounded-3xl p-5 shadow-xl ${index === 0 ? 'bg-lime text-[#1a2e05]' : 'border border-line bg-card'}`}
            >
              <dt className="font-display text-5xl font-extrabold">{value}</dt>
              <dd className="font-semibold leading-tight">{label}</dd>
            </Reveal>
          ))}
        </dl>
      </section>

      <Section label={t.nav.courses} title={t.home.schools}>
        <div className="grid gap-5 md:grid-cols-3">
          {(['frontend', 'backend', 'tools'] as const).map((school, index) => (
            <Reveal key={school} delay={index * 120} className="flex flex-col">
            <div className="flex flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-lg transition hover:-translate-y-1">
              <div className={`bg-gradient-to-br p-6 text-white ${SCHOOLS[school].gradient}`}>
                <h3 className="text-2xl font-bold">{t.categories[school]}</h3>
                <p className="mt-1 text-white/90">{t.home.schoolText[school]}</p>
              </div>
              <ul className="flex flex-col gap-1 p-3">
                {published.filter((course) => course.category === school).map((course) => (
                  <li key={course.slug}>
                    <Link href={`/${lang}/courses/${course.slug}`} className="group flex items-center gap-3 rounded-2xl p-2 hover:bg-paper">
                      <span className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-xs font-bold ${SCHOOLS[school].chip}`}>
                        {ACADEMY[course.slug].code}
                      </span>
                      <span className="font-semibold group-hover:underline">{course.title[lang]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="plan" label={t.academy} title={t.home.planTitle} text={t.home.planText}>
        <ol className="grid gap-6 md:grid-cols-4">
          {PLAN.map((slugs, index) => (
            <Reveal as="li" key={index} delay={index * 120} className="flex flex-col gap-3 before:mb-1 before:h-2 before:rounded-full before:bg-gradient-to-r before:from-green-600 before:to-lime-400">
              <h3 className="text-xl font-semibold">{t.home.term(index + 1)}</h3>
              {slugs.map((slug) => {
                const course = bySlug(slug)
                if (!course) return null
                return (
                  <Link key={slug} href={`/${lang}/courses/${slug}`} className={`rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-lg ${SCHOOLS[course.category].tint}`}>
                    <span className={`mb-2 inline-block rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${SCHOOLS[course.category].chip}`}>{ACADEMY[slug].code}</span>
                    <span className="block font-semibold leading-snug">{course.title[lang]}</span>
                    <span className="text-sm text-muted">{t.course.weeks(ACADEMY[slug].weeks)}</span>
                  </Link>
                )
              })}
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section label={t.nav.admissions} title={t.home.calendar}>
        <ul className="border-t border-line">
          {upcoming.map((course, index) => (
            <Reveal as="li" key={course.slug} delay={index * 70} className="border-b border-line">
              <Link href={`/${lang}/courses/${course.slug}`} className="group flex items-center gap-5 py-4">
                <span className={`flex w-16 shrink-0 flex-col items-center rounded-2xl bg-gradient-to-br py-1.5 text-white ${SCHOOLS[course.category].gradient}`}>
                  <span className="font-display text-2xl font-semibold">{formatDate(ACADEMY[course.slug].start, lang, { day: 'numeric' })}</span>
                  <span className="text-xs font-bold uppercase">{formatDate(ACADEMY[course.slug].start, lang, { month: 'short' })}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl group-hover:underline">{course.title[lang]}</span>
                  <span className="text-muted">{ACADEMY[course.slug].days[lang]}</span>
                </span>
                <span className="hidden text-muted sm:block">{t.course.seats(course.seats)}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="faculty" label={t.academy} title={t.home.faculty}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(TEACHERS).map(([id, teacher], index) => (
            <Reveal as="li" key={id} delay={index * 90} className="flex">
              <div className="flex w-full flex-col items-center gap-2 rounded-3xl border border-line bg-card p-6 text-center transition hover:-translate-y-1">
              <span className={`rounded-full bg-gradient-to-br p-1 ${[SCHOOLS.frontend, SCHOOLS.frontend, SCHOOLS.backend, SCHOOLS.tools][index].gradient}`}>
                <Avatar name={teacher.name} size="xl" />
              </span>
              <h3 className="text-xl font-semibold">{teacher.name}</h3>
              <p className="text-muted">{teacher.role[lang]}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="admissions" label={t.nav.admissions} title={t.home.admissions}>
        <Reveal className="rounded-xl border border-line bg-card p-6">
          <Stepper orientation="vertical" numbered current={0} steps={t.home.steps} />
        </Reveal>
      </Section>

      {/* Preguntas: un cartel con la invitación y las respuestas como conversación. */}
      <Reveal as="section" aria-labelledby="faq-title" className={`${wrap} grid gap-6 pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-start`}>
        <div className="relative flex flex-col items-start gap-4 overflow-hidden rounded-3xl bg-gradient-to-br from-[#0d3b26] to-[#2f9e55] p-8 text-white lg:sticky lg:top-20">
          <span aria-hidden className="absolute -right-6 -top-10 select-none font-display text-[11rem] font-extrabold leading-none text-lime/25">?</span>
          <p className="relative rounded-full bg-lime px-3 py-1 text-sm font-bold text-[#1a2e05]">{t.home.faqBadge}</p>
          <h2 id="faq-title" className="relative text-3xl font-extrabold sm:text-4xl">{t.home.faqTitle}</h2>
          <p className="relative text-white/90">{t.home.faqText}</p>
          <Link href={`/${lang}/courses`} className="relative flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-bold text-[#0d3b26] transition hover:-translate-y-0.5">
            {t.home.browse} <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <div className="faq">
          <Accordion
            variant="separated"
            defaultOpen={['0']}
            items={t.home.faq.map((item, i) => ({ id: String(i), title: item.q, content: item.a }))}
          />
        </div>
      </Reveal>
    </>
  )
}
