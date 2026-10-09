// components/ui/PlusMark.tsx
// La crucecita en los cruces de una grilla.
//
// Un solo primitivo y no una copia por bloque: si cada uno tiene la suya, el
// día que cambie el grosor del trazo el sitio queda con cruces distintas.
// Es decorativo: aria-hidden para que un lector de pantalla no lo anuncie.

const POS = {
  tl: '-left-[9px] -top-[9px]',
  tr: '-right-[9px] -top-[9px]',
  bl: '-bottom-[9px] -left-[9px]',
  br: '-bottom-[9px] -right-[9px]',
} as const

export function PlusMark({ at, className = '' }: { at: keyof typeof POS; className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute z-10 text-faint ${POS[at]} ${className}`}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor">
        <path d="M9 3v12M3 9h12" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </span>
  )
}
