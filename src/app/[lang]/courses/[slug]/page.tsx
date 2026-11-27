import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CourseDetail } from '@/components/CourseDetail'
import { COURSES } from '@/lib/courses'
import type { Lang } from '@/lib/i18n'

type Props = { params: Promise<{ lang: Lang; slug: string }> }

export const generateStaticParams = () => COURSES.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params
  const course = COURSES.find((item) => item.slug === slug)
  return course ? { title: course.title[lang], description: course.summary[lang] } : {}
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params
  if (!COURSES.some((course) => course.slug === slug)) notFound()
  return <CourseDetail lang={lang} slug={slug} />
}
