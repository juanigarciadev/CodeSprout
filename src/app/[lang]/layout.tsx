import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Sacramento } from 'next/font/google'
import type { ReactNode } from 'react'
import { Shell } from '@/components/Shell'
import { dictionaries, isLang, LANGS } from '@/lib/i18n'
import { fontScript, themeScript } from '@/lib/themeScript'
import '../globals.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

// Para las firmas de los certificados.
const signature = Sacramento({ subsets: ['latin'], weight: '400', variable: '--font-signature', display: 'swap', preload: false })

type Props = { children: ReactNode; params: Promise<{ lang: string }> }

export const dynamicParams = false
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }))
export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const { title, description } = dictionaries[lang].meta
  return { title: { default: title, template: '%s · CodeSprout' }, description }
}

export default async function Layout({ children, params }: Props) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return (
    <html lang={lang} className={`${display.variable} ${sans.variable} ${signature.variable}`} suppressHydrationWarning>
      <head>
        {/* Antes de pintar, para que no haya un destello claro en modo oscuro. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript + fontScript }} />
        {/* Sin JavaScript nada se anima, así que todo se muestra. */}
        <noscript>
          <style>{'.reveal{opacity:1!important;translate:none!important}'}</style>
        </noscript>
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        <Shell lang={lang}>{children}</Shell>
      </body>
    </html>
  )
}
