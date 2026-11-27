'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@blossomui/react/alert'
import { AlertDialog } from '@blossomui/react/alert-dialog'
import { Avatar } from '@blossomui/react/avatar'
import { Badge } from '@blossomui/react/badge'
import { Button, IconButton } from '@blossomui/react/button'
import { BarChart, DonutChart, LineChart } from '@blossomui/react/charts'
import { EmptyState } from '@blossomui/react/empty-state'
import { Input, Switch } from '@blossomui/react/forms'
import { NumberInput } from '@blossomui/react/number-input'
import { Table } from '@blossomui/react/table'
import { Tabs } from '@blossomui/react/tabs'
import { Armchair, DollarSign, Download, Lock, Megaphone, RotateCcw, Search, Sparkles, Trash2, Users, ClipboardList } from 'lucide-react'
import { PageHeader } from './PageHeader'
import { Metric, Panel } from './Panel'
import { ACADEMY, TEACHERS, formatDate } from '@/lib/academy'
import { dashboardText } from '@/lib/dashboardText'
import { dictionaries, price, type Lang } from '@/lib/i18n'
import { useNavigation } from '@/lib/navigation'
import { RouteSkeleton } from './Skeletons'
import { useStore, type LiveCourse, type Order } from '@/lib/store'

const plain = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

/** Una celda de CSV. El apóstrofo evita que una planilla ejecute como fórmula lo que empieza con =, +, - o @. */
const cell = (value: string | number) => `"${String(value).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`

export function AdminPanel({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const d = dashboardText[lang].admin
  const { role, ready, courses, orders, news, update, reset, seed, cancelOrder, addNews, removeNews } = useStore()
  const { navigate } = useNavigation()
  const [tab, setTab] = useState('summary')
  const [query, setQuery] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [cancelling, setCancelling] = useState<Order | null>(null)
  if (!ready) return <RouteSkeleton path={`/${lang}/admin`} />

  if (role !== 'admin') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <EmptyState title={t.admin.need} icon={<Lock size={28} />} action={<Button color="accent" onClick={() => navigate(`/${lang}/login`)}>{t.nav.login}</Button>} />
      </div>
    )
  }

  const title = (slug: string) => courses.find((course) => course.slug === slug)?.title[lang] ?? slug
  const enrolled = (slug: string) => orders.filter((order) => order.items.some((item) => item.slug === slug)).length
  const students = Object.values(
    orders.reduce<Record<string, { email: string; name: string; courses: number; spent: number; last: string }>>((all, order) => {
      const current = all[order.email] ?? { email: order.email, name: order.name, courses: 0, spent: 0, last: order.date }
      all[order.email] = { ...current, courses: current.courses + order.items.length, spent: current.spent + order.total, last: current.last > order.date ? current.last : order.date }
      return all
    }, {}),
  )
  const occupancy = (course: LiveCourse) => Math.max(0, Math.min(100, Math.round(((course.capacity - course.seats) / course.capacity) * 100)))

  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - (5 - index))
    const key = `${date.getFullYear()}-${date.getMonth()}`
    return {
      label: new Intl.DateTimeFormat(lang === 'es' ? 'es-AR' : 'en-US', { month: 'short' }).format(date),
      value: orders.filter((order) => `${new Date(order.date).getFullYear()}-${new Date(order.date).getMonth()}` === key).reduce((sum, order) => sum + order.total, 0),
    }
  })
  const bySchool = (['frontend', 'backend', 'tools'] as const).map((school, index) => ({
    label: t.categories[school],
    value: orders.reduce((sum, order) => sum + order.items.filter((item) => courses.find((c) => c.slug === item.slug)?.category === school).length, 0),
    color: ['#22c55e', '#14b8a6', '#a3e635'][index],
  }))
  const low = courses.filter((course) => course.published && course.seats <= 5)

  const summary = (
    <div className="flex flex-col gap-5">
      {orders.length < 5 && (
        <div className="flex flex-col items-start gap-3 rounded-3xl border border-dashed border-line p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted">{d.seedHint}</p>
          <Button color="accent" icon={<Sparkles size={16} />} onClick={seed}>{d.seed}</Button>
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label={t.admin.revenue} value={price(orders.reduce((sum, order) => sum + order.total, 0), lang)} icon={<DollarSign size={22} />} />
        <Metric label={t.admin.orders} value={orders.length} icon={<ClipboardList size={22} />} />
        <Metric label={d.students} value={students.length} icon={<Users size={22} />} />
        <Metric label={d.occupancy} value={`${Math.round(courses.reduce((sum, c) => sum + occupancy(c), 0) / courses.length)}%`} icon={<Armchair size={22} />} />
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Panel title={d.revenueByMonth}>
          <LineChart data={months} filled height={220} label={d.revenueByMonth} />
        </Panel>
        <Panel title={d.bySchool}>
          <DonutChart data={bySchool} legend center={bySchool.reduce((sum, item) => sum + item.value, 0)} label={d.bySchool} />
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Panel title={d.byCourse}>
          <BarChart horizontal showValues data={courses.map((c) => ({ label: ACADEMY[c.slug].code, value: occupancy(c), color: occupancy(c) >= 90 ? '#eab308' : '#22c55e' }))} label={d.byCourse} />
        </Panel>
        <Panel title={d.alerts}>
          {low.length ? (
            low.map((course) => (
              <Alert key={course.slug} color={course.seats === 0 ? 'red' : 'yellow'} showIcon>
                {d.lowSeats(course.title[lang], course.seats)}
              </Alert>
            ))
          ) : (
            <p className="text-muted">{d.allGood}</p>
          )}
        </Panel>
      </div>
    </div>
  )

  const labels = { increase: t.admin.increase, decrease: t.admin.decrease }
  const number = (course: LiveCourse, key: 'price' | 'seats', label: string) => (
    <div className="w-36">
      <NumberInput labels={labels} label={label} min={0} max={999} value={course[key]} onChange={(value) => value !== null && update(course.slug, { [key]: value })} />
    </div>
  )
  const searchBox = <Input label={d.search} icon={<Search size={16} />} value={query} onChange={(event) => setQuery(event.target.value)} />

  const coursesTab = (
    <Panel>
      {searchBox}
      <div className="min-w-0 overflow-x-auto">
        <Table<LiveCourse>
          caption={d.tabs.courses}
          rows={courses.filter((c) => plain(`${ACADEMY[c.slug].code} ${c.title[lang]}`).includes(plain(query)))}
          rowKey={(course) => course.slug}
          columns={[
            { key: 'title', header: t.admin.course, sortable: true, sortValue: (c) => c.title[lang], render: (c) => <span className="font-medium">{c.title[lang]}</span> },
            { key: 'price', header: t.admin.price, render: (c) => number(c, 'price', t.admin.priceOf(c.title[lang])) },
            { key: 'seats', header: t.admin.stock, render: (c) => number(c, 'seats', t.admin.seatsOf(c.title[lang])) },
            { key: 'enrolled', header: t.admin.orders, sortable: true, sortValue: (c) => enrolled(c.slug), render: (c) => enrolled(c.slug) },
            { key: 'published', header: t.admin.published, render: (c) => <Switch label={t.admin.publish(c.title[lang])} checked={c.published} onChange={(event) => update(c.slug, { published: event.target.checked })} /> },
          ]}
        />
      </div>
    </Panel>
  )

  const filtered = orders.filter((o) => plain(`${o.id} ${o.name} ${o.email} ${o.items.map((i) => title(i.slug)).join(' ')}`).includes(plain(query)))
  const exportCsv = () => {
    const rows = [
      [t.cart.order, t.admin.date, t.admin.buyer, t.cart.email, t.admin.items, t.cart.total],
      ...filtered.map((o) => [o.id, o.date.slice(0, 10), o.name, o.email, o.items.map((i) => title(i.slug)).join(' | '), o.total]),
    ]
    const link = document.createElement('a')
    // La marca inicial hace que Excel respete los acentos.
    link.href = URL.createObjectURL(new Blob(['﻿', rows.map((row) => row.map(cell).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
    link.download = 'inscripciones.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  const enrollments = (
    <Panel>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">{searchBox}</div>
        <Button color="secondary" icon={<Download size={16} />} disabled={!filtered.length} onClick={exportCsv}>{d.export}</Button>
      </div>
      <div className="min-w-0 overflow-x-auto">
        <Table<Order>
          rows={filtered}
          rowKey={(order) => order.id}
          pageSize={8}
          empty={t.admin.noOrders}
          columns={[
            { key: 'id', header: t.cart.order, render: (o) => <span className="flex items-center gap-2 font-mono text-xs">{o.id}{o.demo && <Badge>{d.sample}</Badge>}</span> },
            { key: 'date', header: t.admin.date, sortable: true, sortValue: (o) => o.date, render: (o) => formatDate(o.date, lang, { day: 'numeric', month: 'short' }) },
            { key: 'buyer', header: t.admin.buyer, render: (o) => <span><span className="block font-medium">{o.name}</span><span className="text-xs text-muted">{o.email}</span></span> },
            { key: 'items', header: t.admin.items, render: (o) => o.items.map((i) => title(i.slug)).join(', ') },
            { key: 'total', header: t.cart.total, align: 'right', render: (o) => price(o.total, lang) },
            { key: 'cancel', header: '', render: (o) => <IconButton color="secondary" size="sm" label={d.cancelOf(o.id)} icon={<Trash2 size={14} />} onClick={() => setCancelling(o)} /> },
          ]}
        />
      </div>
    </Panel>
  )

  const studentsTab = (
    <Panel>
      <div className="min-w-0 overflow-x-auto">
        <Table<(typeof students)[number]>
          rows={students}
          rowKey={(student) => student.email}
          pageSize={10}
          empty={d.noStudents}
          columns={[
            { key: 'name', header: t.admin.buyer, sortable: true, render: (s) => <span className="flex items-center gap-3"><Avatar name={s.name} size="sm" /><span><span className="block font-medium">{s.name}</span><span className="text-xs text-muted">{s.email}</span></span></span> },
            { key: 'courses', header: d.courses, sortable: true },
            { key: 'last', header: d.last, render: (s) => formatDate(s.last, lang) },
            { key: 'spent', header: d.spent, align: 'right', sortable: true, render: (s) => price(s.spent, lang) },
          ]}
        />
      </div>
    </Panel>
  )

  const teachers = (
    <div className="grid gap-5 md:grid-cols-2">
      {Object.entries(TEACHERS).map(([id, teacher]) => {
        const taught = courses.filter((course) => ACADEMY[course.slug].teacher === id)
        return (
          <Panel key={id}>
            <div className="flex items-center gap-4">
              <Avatar name={teacher.name} size="lg" />
              <div>
                <h2 className="text-xl font-bold">{teacher.name}</h2>
                <p className="text-muted">{teacher.role[lang]} · {d.weekly(taught.reduce((sum, c) => sum + (ACADEMY[c.slug].days.es.startsWith('Sáb') ? 3 : 4), 0))}</p>
              </div>
            </div>
            <ul className="flex flex-col divide-y divide-line">
              {taught.map((course) => (
                <li key={course.slug} className="flex justify-between gap-3 py-2">
                  <span><span className="mr-2 font-mono text-xs text-pop">{ACADEMY[course.slug].code}</span>{course.title[lang]}</span>
                  <span className="shrink-0 text-sm text-muted">{d.inscriptions(enrolled(course.slug))}</span>
                </li>
              ))}
            </ul>
          </Panel>
        )
      })}
    </div>
  )

  const publishNews = (event: FormEvent) => {
    event.preventDefault()
    if (!announcement.trim()) return
    addNews(announcement.trim())
    setAnnouncement('')
  }
  const newsTab = (
    <Panel>
      <p className="text-muted">{d.newsHint}</p>
      <form onSubmit={publishNews} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Input label={d.newsLabel} maxLength={80} value={announcement} onChange={(event) => setAnnouncement(event.target.value)} />
        </div>
        <Button type="submit" color="accent" icon={<Megaphone size={16} />}>{d.publishNews}</Button>
      </form>
      {news.length ? (
        <ul className="flex flex-col gap-2">
          {news.map((text) => (
            <li key={text} className="flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-2">
              <span className="min-w-0 break-words">📣 {text}</span>
              <IconButton color="secondary" size="sm" label={d.removeNews(text)} icon={<Trash2 size={14} />} onClick={() => removeNews(text)} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">{d.noNews}</p>
      )}
    </Panel>
  )

  return (
    <>
      <PageHeader title={t.admin.title} text={t.admin.local} />
      <div className="mx-auto w-full min-w-0 max-w-6xl px-4 py-8">
        <div className="flex flex-col-reverse gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="overflow-x-auto">
            <Tabs
              variant="pills"
              value={tab}
              onChange={(id) => {
                setQuery('')
                setTab(id)
              }}
              tabs={(Object.keys(d.tabs) as (keyof typeof d.tabs)[]).map((id) => ({ id, label: d.tabs[id], content: null }))}
            />
          </div>
          <Button color="secondary" icon={<RotateCcw size={16} />} onClick={() => setConfirming(true)}>{t.admin.reset}</Button>
        </div>
        <div key={tab} className="rise mt-4">
          {{ summary, courses: coursesTab, enrollments, students: studentsTab, teachers, news: newsTab }[tab as keyof typeof d.tabs]}
        </div>
      </div>

      <AlertDialog open={confirming} tone="danger" title={t.admin.resetTitle} confirmLabel={t.admin.confirm} cancelLabel={t.admin.cancel} onClose={() => setConfirming(false)} onConfirm={() => { reset(); setConfirming(false) }}>
        {t.admin.resetText}
      </AlertDialog>
      <AlertDialog open={!!cancelling} tone="danger" title={d.cancelTitle} confirmLabel={d.cancelOrder} cancelLabel={t.nav.close} onClose={() => setCancelling(null)} onConfirm={() => { if (cancelling) cancelOrder(cancelling.id); setCancelling(null) }}>
        {d.cancelText}
      </AlertDialog>
    </>
  )
}
