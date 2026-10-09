'use client'
// components/layout/MobileCta.tsx
// Barra fija con el CTA, solo en mobile y solo después de pasar el hero.
//
// En mobile el CTA del header desaparece detrás del menú, así que una vez que
// el usuario scrollea no tiene ninguna acción a mano. En una landing de
// conversión eso es tráfico que se pierde por fricción. Aparece recién pasando
// el hero: mientras el CTA del hero se ve, una barra fija es redundante.

import { useEffect, useState } from 'react'
import { externalProps } from '@/components/ui/Section'
import type { Cta } from '@/config/types'

export function MobileCta({ cta }: { cta: Cta }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    // IntersectionObserver y no un listener de scroll: no dispara en cada pixel.
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { threshold: 0 })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-[var(--glass)] px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm md:hidden">
      <a
        href={cta.href}
        {...externalProps(cta.external)}
        className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-primary-strong px-6 text-sm font-semibold text-on-primary"
      >
        {cta.label}
      </a>
    </div>
  )
}
