'use client'

import { useState, type ReactNode } from 'react'
import { Badge } from '@blossomui/react/badge'
import { Button } from '@blossomui/react/button'
import { Gauge } from '@blossomui/react/charts'
import { EmptyState } from '@blossomui/react/empty-state'
import { Checkbox } from '@blossomui/react/forms'
import { Modal } from '@blossomui/react/modal'
import { ProgressBar } from '@blossomui/react/progress-bar'
import { Table } from '@blossomui/react/table'
import { Tabs } from '@blossomui/react/tabs'
import { Timeline } from '@blossomui/react/timeline'
import { Award, BookOpen, CalendarDays, Check, CircleCheck, Clock, Flame, GraduationCap, Lock, PlayCircle, Printer, Receipt, Sprout, Trophy } from 'lucide-react'
import { Certificate } from './Certificate'
import { PageHeader } from './PageHeader'
import { Receipt as ReceiptDocument } from './Receipt'
import { Metric, Panel } from './Panel'
import { ACADEMY, PLAN, formatDate } from '@/lib/academy'
import { dashboardText } from '@/lib/dashboardText'
import { dictionaries, price, type Lang } from '@/lib/i18n'
import { useNavigation } from '@/lib/navigation'
import { RouteSkeleton } from './Skeletons'
import { SCHOOLS } from '@/lib/schools'
import { useStore, type LiveCourse, type Order } from '@/lib/store'

const lessonsOf = (course: LiveCourse) => course.syllabus.flatMap((module) => module.lessons)

/** Días de la semana (0 = lunes) en que se dicta una materia. */
const weekdays = (slug: string) => {
  const days = ACADEMY[slug].days.es
  return days.startsWith('Lunes') ? [0, 2] : days.startsWith('Martes') ? [1, 3] : [5]
}

export function MyCourses({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const d = dashboardText[lang].campus
  const { role, owned, courses, ready, done, orders, toggleLesson } = useStore()
  const { navigate } = useNavigation()
  const [tab, setTab] = useState('summary')
  const [certificate, setCertificate] = useState<LiveCourse | null>(null)
  const [receipt, setReceipt] = useState<Order | null>(null)
  if (!ready) return <RouteSkeleton path={`/${lang}/my-courses`} />

  const mine = courses.filter((course) => owned.has(course.slug))
  const empty = (title: string, text: string, icon: ReactNode, label: string, path: string) => (
    <div className="mx-auto max-w-2xl px-4 py-16">
      <EmptyState title={title} description={text} icon={icon} action={<Button color="accent" onClick={() => navigate(`/${lang}/${path}`)}>{label}</Button>} />
    </div>
  )
  if (!role) return empty(t.mine.need, '', <Lock size={28} />, t.nav.login, 'login')
  if (!mine.length) return empty(t.mine.empty, t.mine.emptyText, <BookOpen size={28} />, t.home.browse, 'courses')

  const myOrders = orders.filter((order) => !order.demo)
  const student = myOrders[0]?.name ?? t.login.student
  const seen = (course: LiveCourse) => done[course.slug]?.length ?? 0
  const progress = (course: LiveCourse) => Math.round((seen(course) / lessonsOf(course).length) * 100)
  const approved = mine.filter((course) => progress(course) === 100)
  const totalLessons = mine.reduce((sum, course) => sum + lessonsOf(course).length, 0)
  const totalSeen = mine.reduce((sum, course) => sum + seen(course), 0)
  const overall = Math.round((totalSeen / totalLessons) * 100)
  const hours = Math.round(mine.reduce((sum, course) => sum + (course.hours * seen(course)) / lessonsOf(course).length, 0))
  const current = mine.find((course) => progress(course) < 100)
  const nextLesson = current && lessonsOf(current).find((lesson) => !done[current.slug]?.includes(lesson.es))

  const achievements = [
    { key: 'first', icon: Sprout, won: true },
    { key: 'lesson', icon: PlayCircle, won: totalSeen > 0 },
    { key: 'half', icon: Flame, won: overall >= 50 },
    { key: 'certificate', icon: GraduationCap, won: approved.length > 0 },
    { key: 'three', icon: Trophy, won: mine.length >= 3 },
  ] as const

  const summary = (
    <div className="flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <Metric label={d.enrolled} value={mine.length} icon={<BookOpen size={22} />} />
        <Metric label={d.approved} value={approved.length} icon={<CircleCheck size={22} />} />
        <Metric label={d.hours} value={hours} icon={<Clock size={22} />} />
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Panel title={d.next}>
          {current && nextLesson ? (
            <div className={`flex flex-col gap-4 rounded-2xl bg-gradient-to-br p-5 text-white ${SCHOOLS[current.category].gradient}`}>
              <span className="font-mono text-sm text-white/80">{ACADEMY[current.slug].code} · {current.title[lang]}</span>
              <p className="font-display text-3xl font-bold">{nextLesson[lang]}</p>
              <button
                type="button"
                onClick={() => toggleLesson(current.slug, nextLesson.es)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 font-bold text-[#1a2e05] sm:w-fit"
              >
                <Check size={18} aria-hidden /> {d.markDone}
              </button>
            </div>
          ) : (
            <p className="text-lg">{d.allDone}</p>
          )}
          {mine.map((course) => (
            <ProgressBar key={course.slug} value={progress(course)} label={course.title[lang]} showValue color="accent" />
          ))}
        </Panel>
        <Panel title={d.overall}>
          <div className="flex justify-center">
            <Gauge value={overall} unit="%" size={200} label={d.overall} />
          </div>
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title={d.achievements}>
          <ul className="grid grid-cols-2 gap-3">
            {achievements.map(({ key, icon: Icon, won }) => (
              <li key={key} className={`flex flex-col gap-1 rounded-2xl border p-3 ${won ? 'border-[var(--blossom-accent)]' : 'border-line opacity-50'}`}>
                <Icon size={22} aria-hidden className={won ? 'text-[var(--blossom-accent)]' : ''} />
                <span className="font-bold">{d.badges[key][0]}</span>
                <span className="text-xs text-muted">{won ? d.badges[key][1] : d.locked}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title={d.starts}>
          <Timeline
            items={[...mine]
              .sort((a, b) => ACADEMY[a.slug].start.localeCompare(ACADEMY[b.slug].start))
              .map((course) => ({
                title: course.title[lang],
                date: formatDate(ACADEMY[course.slug].start, lang),
                description: ACADEMY[course.slug].days[lang],
              }))}
          />
        </Panel>
      </div>
    </div>
  )

  const study = (
    <div className="flex flex-col gap-5">
      <p className="text-muted">{t.mine.hint}</p>
      {mine.map((course) => (
        <Panel key={course.slug} title={course.title[lang]} action={<span className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${SCHOOLS[course.category].chip}`}>{ACADEMY[course.slug].code}</span>}>
          <ProgressBar value={progress(course)} label={t.mine.progress} showValue color="accent" />
          <div className="grid gap-5 sm:grid-cols-2">
            {course.syllabus.map((module, index) => (
              <fieldset key={index} className="flex flex-col gap-2">
                <legend className="mb-2 font-display text-lg">{t.course.unit(index + 1)}: {module.title[lang]}</legend>
                {module.lessons.map((lesson) => (
                  <Checkbox key={lesson.es} label={lesson[lang]} checked={done[course.slug]?.includes(lesson.es) ?? false} onChange={() => toggleLesson(course.slug, lesson.es)} />
                ))}
              </fieldset>
            ))}
          </div>
          {progress(course) === 100 && (
            <Button className="w-full" color="accent" icon={<Award size={16} />} onClick={() => setCertificate(course)}>{t.mine.certificate}</Button>
          )}
        </Panel>
      ))}
    </div>
  )

  const schedule = (
    <Panel title={d.week}>
      <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {d.days.map((day, index) => {
          const classes = mine.filter((course) => weekdays(course.slug).includes(index))
          return (
            <li key={day} className="flex flex-col gap-2 rounded-2xl bg-paper p-3">
              <span className="flex items-center gap-1.5 font-bold"><CalendarDays size={14} aria-hidden /> {day}</span>
              {classes.length ? (
                classes.map((course) => (
                  <span key={course.slug} className={`rounded-xl p-2 text-sm text-white ${SCHOOLS[course.category].chip}`}>
                    <span className="block font-bold leading-tight">{course.title[lang]}</span>
                    <span className="text-xs opacity-90">{ACADEMY[course.slug].days[lang].split(', ')[1]}</span>
                  </span>
                ))
              ) : (
                <span className="text-sm text-muted">{d.free}</span>
              )}
            </li>
          )
        })}
      </ul>
    </Panel>
  )

  const plan = PLAN.flatMap((slugs, term) => slugs.map((slug) => ({ slug, term: term + 1 })))
    .flatMap(({ slug, term }) => {
      const course = courses.find((item) => item.slug === slug)
      return course ? [{ course, term, status: !owned.has(slug) ? 'pending' : progress(course) === 100 ? 'approved' : 'current' }] : []
    })
  const record = (
    <Panel title={d.diploma}>
      <ProgressBar value={Math.round((approved.length / plan.length) * 100)} label={`${d.approved}: ${approved.length}/${plan.length}`} showValue color="accent" />
      <div className="min-w-0 overflow-x-auto">
        <Table<(typeof plan)[number]>
          rows={plan}
          rowKey={(row) => row.course.slug}
          columns={[
            { key: 'term', header: d.term },
            { key: 'code', header: t.course.code, render: (row) => <span className="font-mono text-sm">{ACADEMY[row.course.slug].code}</span> },
            { key: 'name', header: dashboardText[lang].admin.courses, render: (row) => <span className="font-medium">{row.course.title[lang]}</span> },
            {
              key: 'status',
              header: d.state,
              render: (row) => (
                <Badge color={row.status === 'approved' ? 'green' : row.status === 'current' ? 'yellow' : 'default'}>
                  {d.status[row.status as keyof typeof d.status]}
                </Badge>
              ),
            },
          ]}
        />
      </div>
    </Panel>
  )

  const certificates = approved.length ? (
    <div className="grid gap-5 md:grid-cols-2">
      {approved.map((course) => (
        <button key={course.slug} type="button" onClick={() => setCertificate(course)} className="rounded-3xl text-left transition hover:-translate-y-1">
          <Certificate lang={lang} name={student} course={course.title[lang]} detail={t.mine.approvedOn} />
        </button>
      ))}
    </div>
  ) : (
    <EmptyState title={t.mine.certificate} description={d.noCertificates} icon={<Award size={28} />} />
  )

  const payments = (
    <Panel title={d.tabs.payments}>
      <div className="min-w-0 overflow-x-auto">
        <Table<Order>
          rows={myOrders}
          rowKey={(order) => order.id}
          empty={d.noPayments}
          columns={[
            { key: 'id', header: t.cart.order },
            { key: 'date', header: t.admin.date, render: (order) => formatDate(order.date, lang, { day: 'numeric', month: 'short', year: 'numeric' }) },
            { key: 'total', header: t.cart.total, render: (order) => price(order.total, lang) },
            {
              key: 'receipt',
              header: '',
              render: (order) => (
                <Button color="secondary" size="sm" icon={<Receipt size={14} />} onClick={() => setReceipt(order)}>{d.receipt}</Button>
              ),
            },
          ]}
        />
      </div>
    </Panel>
  )

  return (
    <>
      <PageHeader eyebrow={t.mine.record} title={d.hello(student.split(' ')[0])} text={`${d.overall}: ${overall}%`} />
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="overflow-x-auto">
          <Tabs
            variant="pills"
            value={tab}
            onChange={setTab}
            tabs={(Object.keys(d.tabs) as (keyof typeof d.tabs)[]).map((id) => ({ id, label: d.tabs[id], content: null }))}
          />
        </div>
        <div key={tab} className="rise mt-4">
          {{ summary, study, schedule, record, certificates, payments }[tab as keyof typeof d.tabs]}
        </div>
      </div>
      <Modal
        size="lg"
        open={!!certificate}
        onClose={() => setCertificate(null)}
        title={t.home.certificate}
        closeLabel={t.nav.close}
        footer={
          <Button color="accent" icon={<Printer size={16} />} onClick={() => window.print()}>
            {t.certificate.print}
          </Button>
        }
      >
        {certificate && (
          <>
            <style>{'@media print { @page { size: A4 landscape; margin: 0; } }'}</style>
            <div className="print-area">
              <Certificate lang={lang} name={student} course={certificate.title[lang]} detail={`${t.mine.approvedOn} · ${formatDate(new Date().toISOString(), lang)}`} />
            </div>
          </>
        )}
      </Modal>
      <Modal open={!!receipt} onClose={() => setReceipt(null)} title={t.cart.done} closeLabel={t.nav.close}>
        {receipt && <ReceiptDocument lang={lang} order={receipt} heading={false} />}
      </Modal>
    </>
  )
}
