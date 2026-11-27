'use client'

import Link from 'next/link'
import { useEffect, useState, type ReactNode } from 'react'
import { Button } from '@blossomui/react/button'
import { Drawer } from '@blossomui/react/drawer'
import { ClipboardList, LogIn, LogOut, Menu } from 'lucide-react'
import { Crest } from './Crest'
import { LanguageSelect, ThemeMenu } from './Preferences'
import { RouteSkeleton } from './Skeletons'
import { dictionaries, type Lang } from '@/lib/i18n'
import { NavigationProvider, useNavigation } from '@/lib/navigation'
import { StoreProvider, useStore } from '@/lib/store'
import { ThemeProvider } from '@/lib/theme'

function useLinks(lang: Lang) {
  const t = dictionaries[lang]
  const { role } = useStore()
  return [
    { label: t.nav.courses, href: `/${lang}/courses` },
    { label: t.nav.plan, href: `/${lang}#plan` },
    { label: t.nav.faculty, href: `/${lang}#faculty` },
    { label: t.nav.admissions, href: `/${lang}#admissions` },
    ...(role === 'student' ? [{ label: t.nav.myCourses, href: `/${lang}/my-courses` }] : []),
    ...(role === 'admin' ? [{ label: t.nav.admin, href: `/${lang}/admin` }] : []),
  ]
}

function Header({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const { role, cart, courses, news, logout } = useStore()
  const links = useLinks(lang)
  // La ruta es la de destino apenas se toca el enlace, así el menú se marca al instante.
  const { path: pathname, navigate } = useNavigation()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  // Cuando el encabezado grande se fue de la pantalla, aparece la versión compacta.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 190)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  // Las promociones salen de los datos: avisa de las materias con pocas vacantes.
  const promos = [
    ...news.map((text) => `📣 ${text}`),
    ...t.promos.items,
    ...courses
      .filter((course) => course.published && course.seats > 0 && course.seats <= 7)
      .map((course) => t.promos.lastSeats(course.title[lang], course.seats)),
  ]
  const cartLabel = `${t.nav.cart} (${cart.length})`

  const session = role ? (
    <Button color="secondary" size="sm" icon={<LogOut size={14} />} onClick={() => { logout(); navigate(`/${lang}`) }}>
      {t.nav.logout}
    </Button>
  ) : (
    <Button color="accent" size="sm" icon={<LogIn size={14} />} onClick={() => navigate(`/${lang}/login`)}>
      {t.nav.login}
    </Button>
  )

  const compact = (
    // Oculta queda fuera del teclado y de los lectores de pantalla.
    <div
      inert={!scrolled}
      className={`fixed inset-x-0 top-0 z-40 border-b border-line bg-card/90 pt-[env(safe-area-inset-top)] shadow-lg backdrop-blur-md transition-transform duration-300 motion-reduce:transition-none ${
        scrolled ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="header-controls mx-auto flex h-14 max-w-6xl items-center gap-2 px-4">
        <Link href={`/${lang}`} className="!h-auto flex min-w-0 items-center gap-2">
          <Crest className="h-8 w-8 shrink-0" />
          <span className="truncate font-display text-lg font-bold">CodeSprout</span>
        </Link>
        <nav aria-label={t.nav.main} className="ml-6 hidden gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              className="flex items-center rounded-full px-3 text-sm font-semibold text-muted hover:bg-paper hover:text-ink aria-[current=page]:bg-paper aria-[current=page]:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link href={`/${lang}/cart`} aria-label={cartLabel} className="icon-control relative">
            <ClipboardList size={18} aria-hidden />
            {cart.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1 text-xs font-bold text-[#1a2e05]">
                {cart.length}
              </span>
            )}
          </Link>
          <div className="hidden lg:block">{session}</div>
          <button type="button" aria-label={t.nav.menu} onClick={() => setOpen(true)} className="icon-control lg:hidden">
            <Menu size={18} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
    {compact}
    <header className="border-b border-line bg-card">
      {/* Cinta de promociones: se detiene al pasar el mouse. */}
      <div role="region" aria-label={t.promos.label} className="marquee-box overflow-hidden bg-lime text-[#1a2e05]">
        <div className="marquee">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex min-w-[100vw] shrink-0 items-center justify-around">
              {promos.map((promo) => (
                <li key={promo} className="whitespace-nowrap px-6 py-2 text-sm font-bold">
                  {promo}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:gap-4">
        <Link href={`/${lang}`} className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Crest className="h-9 w-9 shrink-0 sm:h-12 sm:w-12" />
          <span className="flex flex-col leading-tight">
            <span className="truncate font-display text-lg font-semibold sm:text-2xl">CodeSprout</span>
            <span className="hidden text-xs uppercase tracking-[0.2em] text-muted sm:block">{t.academy}</span>
          </span>
        </Link>
        <div className="header-controls flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSelect lang={lang} />
            <ThemeMenu lang={lang} />
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <Button color="secondary" size="sm" icon={<ClipboardList size={14} />} onClick={() => navigate(`/${lang}/cart`)}>
              {cartLabel}
            </Button>
            {session}
          </div>
          <Link href={`/${lang}/cart`} aria-label={cartLabel} className="icon-control relative lg:hidden">
            <ClipboardList size={18} aria-hidden />
            {cart.length > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime px-1 text-xs font-bold text-[#1a2e05]">
                {cart.length}
              </span>
            )}
          </Link>
          <div className="lg:hidden">
            <button type="button" aria-label={t.nav.menu} onClick={() => setOpen(true)} className="icon-control">
              <Menu size={18} aria-hidden />
            </button>
          </div>
        </div>
      </div>

      <nav aria-label={t.nav.main} className="mx-auto hidden max-w-6xl gap-8 border-t border-line px-4 lg:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={pathname === link.href ? 'page' : undefined}
            className="-mb-px border-b-2 border-transparent py-3 font-semibold text-muted hover:text-ink aria-[current=page]:border-pop aria-[current=page]:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Drawer open={open} onClose={() => setOpen(false)} title="CodeSprout" closeLabel={t.nav.close}>
        <nav aria-label={t.nav.main} className="flex flex-col">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-neutral-200 py-3 text-lg font-semibold dark:border-neutral-700">
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-4 pt-4">
            <LanguageSelect lang={lang} label={t.nav.language} />
            <div className="flex flex-col items-start gap-1.5">
              <span className="text-sm font-medium">{t.theme.title}</span>
              <ThemeMenu lang={lang} />
            </div>
            {session}
          </div>
        </nav>
      </Drawer>
    </header>
    </>
  )
}

// Mientras carga se ve el esqueleto de la pantalla de destino.
function Content({ children }: { children: ReactNode }) {
  const { path, loading } = useNavigation()
  return <main className="flex-1">{loading ? <RouteSkeleton path={path} /> : children}</main>
}

function SiteFooter({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const links = useLinks(lang)
  return (
    <footer className="mt-20 rounded-t-[2.5rem] bg-gradient-to-br from-[#0b2f1f] to-[#14532d] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="flex flex-col items-start gap-3">
          <Crest className="h-16 w-16" />
          <p className="font-display text-2xl">CodeSprout</p>
          <p className="font-display opacity-80">{t.motto}</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="mb-1 text-sm uppercase tracking-[0.2em] opacity-70">{t.footer.explore}</p>
          {links.slice(0, 4).map((link) => (
            <Link key={link.href} href={link.href} className="w-fit hover:underline">{link.label}</Link>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className="mb-1 text-sm uppercase tracking-[0.2em] opacity-70">{t.footer.account}</p>
          <Link href={`/${lang}/login`} className="w-fit hover:underline">{t.nav.login}</Link>
          <Link href={`/${lang}/cart`} className="w-fit hover:underline">{t.nav.cart}</Link>
          <a href="https://blossomui.vercel.app/" target="_blank" rel="noopener" className="w-fit hover:underline">Blossom UI</a>
        </div>
      </div>
      <p className="border-t border-white/20 px-4 py-4 text-center text-sm opacity-75">{t.demo}</p>
    </footer>
  )
}

export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <ThemeProvider lang={lang}>
    <StoreProvider>
      <NavigationProvider>
        <div className="flex min-h-screen flex-col">
          <Header lang={lang} />
          <Content>{children}</Content>
          <SiteFooter lang={lang} />
        </div>
      </NavigationProvider>
    </StoreProvider>
    </ThemeProvider>
  )
}
