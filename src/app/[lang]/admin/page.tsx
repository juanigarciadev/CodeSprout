import type { Metadata } from 'next'
import { AdminPanel } from '@/components/AdminPanel'
import { dictionaries, type Lang } from '@/lib/i18n'

type Props = { params: Promise<{ lang: Lang }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return { title: dictionaries[lang].admin.title }
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  return <AdminPanel lang={lang} />
}
