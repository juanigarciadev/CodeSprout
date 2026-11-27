import type { ReactNode } from 'react'

type Props = { eyebrow?: string; title: string; text?: string; gradient?: string; children?: ReactNode }

export function PageHeader({ eyebrow, title, text, gradient = 'from-[#0d3b26] via-[#15693f] to-[#2f9e55]', children }: Props) {
  return (
    <div className={`relative overflow-hidden rounded-b-[2.5rem] bg-gradient-to-br text-white ${gradient}`}>
      <span aria-hidden className="absolute -right-12 -top-20 h-64 w-64 rounded-full border-[24px] border-white/15" />
      <div className="rise relative mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-10">
        {eyebrow && <p className="w-fit rounded-full bg-lime px-3 py-1 text-sm font-bold text-[#1a2e05]">{eyebrow}</p>}
        <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {text && <p className="max-w-2xl text-lg text-white/90">{text}</p>}
        {children}
      </div>
    </div>
  )
}
