'use client'

import { Button } from '@blossomui/react/button'
import { GraduationCap, ShieldCheck } from 'lucide-react'
import { Crest } from './Crest'
import { dictionaries, type Lang } from '@/lib/i18n'
import { useNavigation } from '@/lib/navigation'
import { useStore, type Role } from '@/lib/store'

export function LoginView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang]
  const { login } = useStore()
  const { navigate } = useNavigation()

  const enter = (role: Role) => {
    login(role)
    const back = new URLSearchParams(window.location.search).get('next') === 'cart'
    navigate(`/${lang}/${role === 'admin' ? 'admin' : back ? 'cart' : 'my-courses'}`)
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-14">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-card shadow-xl md:grid-cols-2">
        <div className="flex flex-col items-center justify-center gap-4 bg-brand p-10 text-center text-white">
          <Crest className="h-24 w-24" />
          <h1 className="text-3xl font-semibold">{t.login.title}</h1>
          <p className="font-display opacity-80">{t.motto}</p>
        </div>
        <div className="flex flex-col gap-6 p-8">
          <p className="text-muted">{t.login.text}</p>
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">{t.login.student}</h2>
            <p className="text-muted">{t.login.studentText}</p>
            <Button className="w-full" color="accent" icon={<GraduationCap size={16} />} onClick={() => enter('student')}>
              {t.login.asStudent}
            </Button>
          </div>
          <div className="flex flex-col gap-2 border-t border-line pt-6">
            <h2 className="text-xl font-semibold">{t.login.admin}</h2>
            <p className="text-muted">{t.login.adminText}</p>
            <Button className="w-full" color="secondary" icon={<ShieldCheck size={16} />} onClick={() => enter('admin')}>
              {t.login.asAdmin}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
