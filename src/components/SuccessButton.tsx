// Cómo se ve un botón justo después de salir bien: verde, con un tilde que se dibuja.
export function SuccessButton({ label }: { label: string }) {
  return (
    <div role="status" className="success-pop flex w-full items-center justify-center gap-2 rounded-xl bg-lime px-4 py-3 font-bold text-[#1a2e05]">
      <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="success-check" d="M4 12.5 9.5 18 20 6.5" />
      </svg>
      {label}
    </div>
  )
}
