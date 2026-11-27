'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { Alert } from '@blossomui/react/alert'
import { Button, IconButton } from '@blossomui/react/button'
import { EmptyState } from '@blossomui/react/empty-state'
import { Input } from '@blossomui/react/forms'
import { ClipboardList, Printer, Trash2 } from 'lucide-react'
import { PageHeader } from './PageHeader'
import { Receipt } from './Receipt'
import { SoldOut } from './SoldOut'
import { SuccessButton } from './SuccessButton'
import { ACADEMY, formatDate } from '@/lib/academy'
import { dictionaries, price, type Lang } from '@/lib/i18n'
import { useNavigation } from '@/lib/navigation'
import { RouteSkeleton } from './Skeletons'
import { useStore, type Order } from '@/lib/store'

export function CartView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const { cart, role, ready, removeFromCart, purchase } = useStore()
  const { navigate } = useNavigation()
  const [form, setForm] = useState({ name: '', email: '' })
  const [sent, setSent] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)
  // Primero se ve el botón en éxito y enseguida la constancia.
  const [confirming, setConfirming] = useState(false)
  useEffect(() => {
    if (!confirming) return
    const timer = window.setTimeout(() => {
      setOrder(purchase({ name: form.name.trim(), email: form.email.trim() }))
      setConfirming(false)
    }, 1100)
    return () => window.clearTimeout(timer)
  }, [confirming])

  if (!ready) return <RouteSkeleton path={`/${lang}/cart`} />

  if (order) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-12">
        <h1 className="sr-only">{t.cart.done}</h1>
        <Receipt lang={lang} order={order} />
        <div className="no-print grid gap-3 sm:grid-cols-2">
          <Button className="w-full" color="secondary" icon={<Printer size={16} />} onClick={() => window.print()}>
            {t.cart.print}
          </Button>
          <Button className="w-full" color="accent" onClick={() => navigate(`/${lang}/my-courses`)}>
            {t.nav.myCourses}
          </Button>
        </div>
      </div>
    )
  }

  if (!cart.length) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <EmptyState
          title={t.cart.empty}
          description={t.cart.emptyText}
          icon={<ClipboardList size={28} />}
          action={<Button color="accent" onClick={() => navigate(`/${lang}/courses`)}>{t.home.browse}</Button>}
        />
      </div>
    )
  }

  const total = cart.reduce((sum, course) => sum + course.price, 0)
  const blocked = cart.some((course) => !course.published || course.seats < 1)
  const nameError = form.name.trim().length < 3 ? t.cart.invalidName : ''
  const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : t.cart.invalidEmail

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSent(true)
    if (!nameError && !emailError && !blocked) setConfirming(true)
  }

  return (
    <>
      <PageHeader title={t.cart.title} />
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <ul className="border-t-2 border-[var(--blossom-accent)]">
          {cart.map((course) => (
            <li key={course.slug} className="flex flex-wrap items-center gap-4 border-b border-line py-4">
              <span className="w-16 shrink-0 font-mono text-sm text-pop">{ACADEMY[course.slug].code}</span>
              <div className="min-w-0 flex-1">
                <Link href={`/${lang}/courses/${course.slug}`} className="font-display text-xl hover:underline">
                  {course.title[lang]}
                </Link>
                <p className="text-muted">
                  {formatDate(ACADEMY[course.slug].start, lang)} · {price(course.price, lang)}
                </p>
                {(course.seats < 1 || !course.published) && <p className="text-sm text-red-600 dark:text-red-400">{t.cart.unavailable}</p>}
              </div>
              <IconButton color="secondary" label={`${t.cart.remove} ${course.title[lang]}`} icon={<Trash2 size={16} />} onClick={() => removeFromCart(course.slug)} />
              {course.seats < 1 && (
                <div className="w-full">
                  <SoldOut lang={lang} slug={course.slug} />
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 rounded-xl border border-line bg-card p-6">
          <h2 className="text-2xl font-semibold">{t.cart.data}</h2>
          <div className="flex items-baseline justify-between border-b border-line pb-3">
            <span>{t.cart.total}</span>
            <span className="font-display text-3xl font-semibold">{price(total, lang)}</span>
          </div>
          {role !== 'student' ? (
            <>
              <Alert color="yellow" showIcon>{t.cart.needLogin}</Alert>
              <Button className="w-full" color="accent" onClick={() => navigate(`/${lang}/login?next=cart`)}>{t.nav.login}</Button>
            </>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-3">
              <Input label={t.cart.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={sent ? nameError : ''} autoComplete="name" />
              <Input label={t.cart.email} type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={sent ? emailError : ''} autoComplete="email" />
              <p className="text-sm text-muted">{t.cart.simulated}</p>
              {confirming ? (
                <SuccessButton label={t.cart.paid} />
              ) : (
                <Button className="w-full" type="submit" color="accent" size="lg" disabled={blocked}>{t.cart.pay}</Button>
              )}
            </form>
          )}
        </div>
      </div>
    </>
  )
}
