'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Select } from '@blossomui/react/forms'
import { Dropdown } from '@blossomui/react/dropdown'
import { Check, Monitor, Moon, Sun } from 'lucide-react'
import { dictionaries, type Lang } from '@/lib/i18n'
import { useTheme } from '@/lib/theme'

const svg = (body: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 20'>${body}</svg>`)}`

// Argentina: celeste y blanco con el sol.
const argentina = svg(
  `<rect width='30' height='20' fill='#74acdf'/><rect y='6.67' width='30' height='6.66' fill='#fff'/><circle cx='15' cy='10' r='2.4' fill='#f6b40e'/>`,
)

// Estados Unidos: trece franjas y el cantón con estrellas (puntos, a este tamaño).
const usa = svg(
  `<rect width='30' height='20' fill='#fff'/>` +
    Array.from({ length: 7 }, (_, i) => `<rect y='${(i * 40) / 13}' width='30' height='${20 / 13}' fill='#b22234'/>`).join('') +
    `<rect width='13' height='${(20 * 7) / 13}' fill='#3c3b6e'/>` +
    Array.from({ length: 12 }, (_, i) => `<circle cx='${1.9 + (i % 4) * 3.1}' cy='${2 + Math.floor(i / 4) * 3.4}' r='.7' fill='#fff'/>`).join(''),
)

export function LanguageSelect({ lang, label }: { lang: Lang; label?: string }) {
  const pathname = usePathname()
  const router = useRouter()
  return (
    <div className="w-44">
      <Select
        label={label}
        value={lang}
        onChange={(next) => next !== lang && router.push(pathname.replace(`/${lang}`, `/${next}`))}
        // Cada idioma, escrito en ese idioma.
        options={[
          { value: 'es', label: 'Español', image: argentina },
          { value: 'en', label: 'English', image: usa },
        ]}
      />
    </div>
  )
}

const modes = { light: Sun, dark: Moon, system: Monitor }

/** Un solo botón con el ícono del modo elegido, que abre las tres opciones. */
export function ThemeMenu({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const { theme, setTheme } = useTheme()
  const Current = modes[theme]
  return (
    <Dropdown
      align="end"
      label={
        <span className="flex items-center">
          <Current size={18} aria-hidden />
          <span className="sr-only">{`${t.theme.label}: ${t.theme[theme]}`}</span>
        </span>
      }
      items={(['light', 'dark', 'system'] as const).map((mode) => {
        const Icon = theme === mode ? Check : modes[mode]
        return { id: mode, label: t.theme[mode], icon: <Icon size={16} />, onSelect: () => setTheme(mode) }
      })}
    />
  )
}
