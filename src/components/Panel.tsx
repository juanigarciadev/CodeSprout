import type { ReactNode } from 'react'

/** Caja de los tableros. */
export function Panel({ title, action, children, className = '' }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`flex min-w-0 flex-col gap-4 rounded-3xl border border-line bg-card p-5 ${className}`}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="text-xl font-bold">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Metric({ label, value, icon }: { label: string; value: string | number; icon: ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-line bg-card p-5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--blossom-accent)_16%,transparent)] text-[var(--blossom-accent)]">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-display text-3xl font-extrabold tabular-nums">{value}</span>
        <span className="block text-sm text-muted">{label}</span>
      </span>
    </div>
  )
}
