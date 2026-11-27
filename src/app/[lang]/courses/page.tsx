import type { Metadata } from 'next'
import { Catalog } from '@/components/Catalog'
import { dictionaries, type Lang } from '@/lib/i18n'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return { title: dictionaries[lang].catalog.title }
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  return <Catalog lang={lang} />
}
