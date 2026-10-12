'use client'
// components/ui/MouseGlow.tsx
// Un resplandor del primary que sigue al mouse dentro de una tarjeta. Lo usa
// el cierre con órbita (FinalCta). Se mueve con variables CSS, sin re-render.

import type { ReactNode } from 'react'

/** Brillo que sigue al mouse dentro de la tarjeta (CSS var, sin re-render). */
export function MouseGlow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`group/glow relative overflow-hidden ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -z-[1] h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary opacity-0 blur-[100px] transition-opacity duration-500 group-hover/glow:opacity-20"
        style={{ left: 'var(--mx, 50%)', top: 'var(--my, 50%)' }}
      />
      {children}
    </div>
  )
}
