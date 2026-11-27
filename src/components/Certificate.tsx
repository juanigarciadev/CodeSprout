import { Crest } from './Crest'
import { Medal } from './Medal'
import { dictionaries, type Lang } from '@/lib/i18n'

// Autoridades inventadas de la academia.
const SIGNERS = { director: 'Marina Olivares', registrar: 'Esteban Roldán' }

function Signature({ name, role }: { name: string; role: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center">
      <span aria-hidden className="-rotate-3 whitespace-nowrap text-[4.4cqw] leading-none text-[#1e3a8a]" style={{ fontFamily: 'var(--font-signature), cursive' }}>
        {name}
      </span>
      <span className="mt-[0.4cqw] w-full border-t border-[#93ab9b] pt-[0.6cqw] text-[1.6cqw] font-bold">{name}</span>
      <span className="text-[1.4cqw] text-[#4f6559]">{role}</span>
    </div>
  )
}

/**
 * Diploma apaisado (proporción A4). Es siempre "papel", también en modo oscuro, y todo se mide en
 * relación a su ancho (cqw) para que no se deforme en pantallas chicas.
 */
export function Certificate({ lang, name, course, detail }: { lang: Lang; name: string; course: string; detail: string }) {
  const t = dictionaries[lang]
  return (
    <div className="w-full [container-type:inline-size]">
      <div className="certificate aspect-[297/210] w-full overflow-hidden rounded-[2.5cqw] bg-[#fdfbf3] p-[2.2cqw] text-[#10241a] shadow-xl">
        <div className="relative flex h-full flex-col items-center justify-between rounded-[1.4cqw] border-[0.7cqw] border-double border-[#15693f] px-[5cqw] py-[2.6cqw] text-center">
          {/* Esquinas */}
          {['left-[1.2cqw] top-[1.2cqw]', 'right-[1.2cqw] top-[1.2cqw]', 'left-[1.2cqw] bottom-[1.2cqw]', 'right-[1.2cqw] bottom-[1.2cqw]'].map((corner) => (
            <span key={corner} aria-hidden className={`absolute h-[3cqw] w-[3cqw] rounded-full border-[0.5cqw] border-[#84cc16] ${corner}`} />
          ))}
          <div className="flex items-center gap-[1.5cqw]">
            <Crest className="h-[7cqw] w-[7cqw]" />
            <p className="text-left leading-tight">
              <span className="block font-display text-[3.4cqw] font-extrabold">CodeSprout</span>
              <span className="block text-[1.5cqw] uppercase tracking-[0.25em] text-[#4f6559]">{t.academy}</span>
            </p>
          </div>

          <div className="flex w-full flex-col items-center gap-[0.8cqw]">
            <p className="text-[2cqw] font-bold uppercase tracking-[0.3em] text-[#15693f]">{t.home.certificate}</p>
            <p className="text-[1.8cqw] text-[#4f6559]">{t.home.awarded}</p>
            <p className="w-[70%] truncate border-b-[0.25cqw] border-[#c3d6c7] pb-[0.6cqw] font-display text-[5cqw] font-bold leading-tight">{name}</p>
            <p className="font-display text-[3.2cqw] font-semibold leading-tight">{course}</p>
            <p className="text-[1.7cqw] text-[#4f6559]">{detail}</p>
          </div>

          <div className="flex w-full items-end justify-between gap-[3cqw]">
            <Signature name={SIGNERS.director} role={t.certificate.director} />
            <Medal caption={t.certificate.honor} className="h-[15cqw] w-[12.7cqw] shrink-0" />
            <Signature name={SIGNERS.registrar} role={t.certificate.registrar} />
          </div>
        </div>
      </div>
    </div>
  )
}
