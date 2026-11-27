'use client'

import { Crest } from './Crest'
import { ACADEMY, formatDate } from '@/lib/academy'
import { dictionaries, price, type Lang } from '@/lib/i18n'
import { useStore, type Order } from '@/lib/store'

/** La constancia de inscripción, igual al confirmar y al volver a verla desde los pagos. */
export function Receipt({ lang, order, heading = true }: { lang: Lang; order: Order; heading?: boolean }) {
  const t = dictionaries[lang]
  const { courses } = useStore()
  return (
    <div className="certificate rounded-3xl bg-[#fdfbf3] p-2 text-left text-[#10241a]">
      <div className="flex flex-col gap-4 rounded-2xl border-[3px] border-double border-[#15693f] p-5 sm:p-7">
        <div className="flex items-center gap-3 border-b border-[#c3d6c7] pb-4">
          <Crest className="h-14 w-14 shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-xl font-extrabold">CodeSprout</p>
            {heading && <p className="font-semibold text-[#15693f]">{t.cart.done}</p>}
            <p className="font-mono text-xs text-[#4f6559]">
              {order.id} · {formatDate(order.date, lang)}
            </p>
          </div>
        </div>
        <p className="text-base">{t.cart.certifies(order.name)}</p>
        <ul className="border-t border-[#c3d6c7]">
          {order.items.map((item) => (
            <li key={item.slug} className="flex justify-between gap-4 border-b border-[#c3d6c7] py-2">
              <span>
                <span className="mr-3 font-mono text-xs text-[#15693f]">{ACADEMY[item.slug].code}</span>
                {courses.find((course) => course.slug === item.slug)?.title[lang]}
              </span>
              <span className="shrink-0 font-semibold">{price(item.price, lang)}</span>
            </li>
          ))}
        </ul>
        <p className="flex items-baseline justify-between gap-4 rounded-xl bg-[#ecfccb] px-4 py-3">
          <span className="font-semibold">{t.cart.total}</span>
          <span className="font-display text-2xl font-extrabold">{price(order.total, lang)}</span>
        </p>
      </div>
    </div>
  )
}
