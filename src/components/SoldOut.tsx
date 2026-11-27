'use client'

import Link from 'next/link'
import { Alert } from '@blossomui/react/alert'
import { Button } from '@blossomui/react/button'
import { Armchair } from 'lucide-react'
import { dictionaries, type Lang } from '@/lib/i18n'
import { useStore } from '@/lib/store'

/**
 * La demo no puede quedarse sin forma de probarse: si una materia está completa, cualquiera puede
 * agregarle vacantes. Los cambios son solo del navegador de esa persona.
 */
export function SoldOut({ lang, slug }: { lang: Lang; slug: string }) {
  const t = dictionaries[lang]
  const { update } = useStore()
  return (
    <div role="status" className="flex flex-col gap-3">
      <Alert color="yellow" showIcon>
        {t.soldOut.text}
      </Alert>
      <Button className="w-full" color="accent" icon={<Armchair size={16} />} onClick={() => update(slug, { seats: 5 })}>
        {t.soldOut.add}
      </Button>
      <p className="text-center text-sm text-muted">
        {t.soldOut.also}{' '}
        <Link href={`/${lang}/login`} className="font-semibold underline underline-offset-2">
          {t.soldOut.office}
        </Link>
        .
      </p>
    </div>
  )
}
