'use client'
// components/ui/ServicesOrbit.tsx
// Las soluciones como chips alrededor de la marca, con un puntero que las
// recorre una por una. Para el cierre de un sitio que vende varias cosas: el
// visitante ve de un vistazo que hay una puerta para cada uno.
//
// Inspirado en el "highlighter" de 21st.dev. Cambios para el template:
//  · los chips son links reales a cada solución (con el texto del config)
//  · colores por rol, sin slate ni lime
//  · con reduced motion no hay puntero y todos los chips quedan encendidos
//  · hasta 5 chips en posiciones fijas, pensadas para no taparse

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useAnimate, useReducedMotion } from 'framer-motion'

/** Posiciones dentro de la caja de 300 × 270: [left, top] en px del chip. */
const SLOTS: [number, number][] = [
  [150, 34],
  [6, 92],
  [168, 168],
  [40, 214],
  [190, 104],
]
/** Dónde apunta el puntero para cada slot (un poco a la izquierda del chip). */
const POINTS = SLOTS.map(([x, y]) => [x + 22, y + 22] as [number, number])

export function ServicesOrbit({
  items,
  mark,
  brand,
}: {
  items: { label: string; href?: string }[]
  mark: string
  brand: string
}) {
  const [scope, animate] = useAnimate()
  const reduce = useReducedMotion()
  const [active, setActive] = useState(-1)
  const chips = items.slice(0, SLOTS.length)

  useEffect(() => {
    if (reduce || chips.length === 0) return
    let i = 0
    let stopped = false
    const step = async () => {
      if (stopped) return
      const [x, y] = POINTS[i % chips.length]
      await animate('[data-pointer]', { left: x, top: y }, { duration: 0.55, ease: 'easeInOut' })
      if (stopped) return
      setActive(i % chips.length)
      i++
      window.setTimeout(step, 900)
    }
    step()
    return () => {
      stopped = true
    }
  }, [animate, reduce, chips.length])

  return (
    <div ref={scope} className="relative mx-auto h-[270px] w-[300px] shrink-0">
      {/* Anillos tenues alrededor de la marca */}
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line" />
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-line" />
      <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-primary/40 bg-background shadow-[0_0_40px_var(--accent-primary-22)]">
        <Image src={mark} alt={brand} width={48} height={48} unoptimized className="h-7 w-auto object-contain" />
      </span>

      {chips.map((c, i) => {
        const [left, top] = SLOTS[i]
        const on = reduce || active === i
        const cls = `absolute whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
          on ? 'border-primary/60 bg-primary/15 text-primary shadow-[0_0_24px_var(--accent-primary-22)]' : 'border-line bg-surface text-muted'
        }`
        return c.href ? (
          <Link key={c.label} href={c.href} className={`${cls} hover:border-primary/60 hover:text-primary`} style={{ left, top }}>
            {c.label}
          </Link>
        ) : (
          <span key={c.label} className={cls} style={{ left, top }}>
            {c.label}
          </span>
        )
      })}

      {!reduce && (
        <span data-pointer aria-hidden="true" className="pointer-events-none absolute text-primary" style={{ left: 150, top: 120 }}>
          <svg width="17" height="18" viewBox="0 0 12 13" className="fill-current drop-shadow-[0_2px_6px_var(--accent-primary-22)]">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 5.50676L0 0L2.83818 13L6.30623 7.86537L12 5.50676Z" />
          </svg>
        </span>
      )}
    </div>
  )
}
