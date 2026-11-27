'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Badge } from '@blossomui/react/badge'
import { Button } from '@blossomui/react/button'
import { EmptyState } from '@blossomui/react/empty-state'
import { Input, Select } from '@blossomui/react/forms'
import { Search, SearchX } from 'lucide-react'
import { PageHeader } from './PageHeader'
import { Reveal } from './Reveal'
import { ACADEMY, formatDate } from '@/lib/academy'
import { dictionaries, price, type Lang } from '@/lib/i18n'
import { useStore } from '@/lib/store'
import { SCHOOLS } from '@/lib/schools'

// Ignora mayúsculas y tildes al buscar.
const plain = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function Catalog({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const { courses } = useStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [level, setLevel] = useState('all')

  const found = courses.filter(
    (course) =>
      course.published &&
      (category === 'all' || course.category === category) &&
      (level === 'all' || course.level === level) &&
      plain(`${ACADEMY[course.slug].code} ${course.title[lang]} ${course.summary[lang]}`).includes(plain(query.trim())),
  )
  const schools = (['frontend', 'backend', 'tools'] as const).filter((school) => found.some((course) => course.category === school))
  const options = (labels: Record<string, string>) => [{ value: 'all', label: t.catalog.all }, ...Object.entries(labels).map(([value, label]) => ({ value, label }))]

  return (
    <>
      <PageHeader title={t.catalog.title} text={t.catalog.intro} />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[16rem_1fr] lg:items-start">
        <aside className="flex flex-col gap-4 rounded-xl border border-line bg-card p-5">
          <Input label={t.catalog.search} icon={<Search size={16} />} value={query} onChange={(event) => setQuery(event.target.value)} />
          <Select label={t.catalog.category} value={category} onChange={setCategory} options={options(t.categories)} />
          <Select label={t.catalog.level} value={level} onChange={setLevel} options={options(t.levels)} />
        </aside>

        {found.length === 0 ? (
          <EmptyState
            title={t.catalog.none}
            description={t.catalog.noneText}
            icon={<SearchX size={28} />}
            action={<Button color="accent" onClick={() => { setQuery(''); setCategory('all'); setLevel('all') }}>{t.catalog.clear}</Button>}
          />
        ) : (
          <div className="flex min-w-0 flex-col gap-10">
            {schools.map((school) => (
              <Reveal as="section" key={school} className="flex flex-col">
                <h2 className={`mb-2 w-fit rounded-full px-4 py-1.5 text-xl font-bold ${SCHOOLS[school].chip}`}>{t.categories[school]}</h2>
                {found.filter((course) => course.category === school).map((course) => {
                  const record = ACADEMY[course.slug]
                  return (
                    <Link key={course.slug} href={`/${lang}/courses/${course.slug}`} className="group grid gap-2 border-b border-line py-5 sm:grid-cols-[5rem_1fr_auto] sm:gap-5">
                      <span className={`h-fit w-fit rounded-full px-2.5 py-1 font-mono text-xs font-bold ${SCHOOLS[school].chip}`}>{record.code}</span>
                      <span className="flex min-w-0 flex-col gap-1">
                        <h3 className="text-xl font-semibold group-hover:underline">{course.title[lang]}</h3>
                        <span className="text-muted">{course.summary[lang]}</span>
                        <span className="text-sm text-muted">
                          {t.levels[course.level]} · {t.course.weeks(record.weeks)} · {t.course.start}: {formatDate(record.start, lang, { day: 'numeric', month: 'short' })}
                        </span>
                      </span>
                      <span className="flex items-center gap-3 sm:flex-col sm:items-end">
                        <span className="font-display text-2xl font-semibold">{price(course.price, lang)}</span>
                        <Badge color={course.seats === 0 ? 'red' : course.seats <= 5 ? 'yellow' : 'green'}>{t.course.seats(course.seats)}</Badge>
                      </span>
                    </Link>
                  )
                })}
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
