'use client'
// components/ui/MobileCta.tsx
// Barra fija con el CTA, solo en mobile y solo después de pasar el hero.
//
// Por qué existe: en mobile el CTA del header desaparece detrás del menú
// hamburguesa, así que una vez que el usuario scrollea no tiene ninguna acción
// a mano hasta la próxima sección. En una landing de conversión eso es tráfico
// que se pierde por fricción.
//
// Aparece recién pasando el hero, porque mientras el CTA del hero está visible
// una barra fija es redundante y le come pantalla al contenido.

import { useEffect, useState } from 'react'
import { site } from '@/config/site.config'
import type { Lang } from '@/lib/i18n'

export function MobileCta({ lang }: { lang: Lang }) {
  const [show, setShow] = useState(false)
  const cta = site.headerCta[lang]

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) return
    // IntersectionObserver y no un listener de scroll: no dispara en cada pixel,
    // así que no hay jank ni hace falta throttling.
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), {
      threshold: 0,
    })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  if (!show) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-sm md:hidden">
      <a
        href={cta.href}
        {...(cta.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-primary px-6 text-sm font-bold text-background"
      >
        {cta.label} →
      </a>
    </div>
  )
}
