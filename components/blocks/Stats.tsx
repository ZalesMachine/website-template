// components/blocks/Stats.tsx
// Los números del negocio.
//
// Es el bloque que decide si el sitio compite. En un rubro donde todos dicen
// los mismos adjetivos, un número verificable es lo único que diferencia, y
// enfrente de un competidor que arma su home sobre métricas, adjetivos no
// alcanzan.
//
// Dos layouts (ver config/blocks/stats.ts):
//  · cards (un cliente): tarjetas con el número grande, para cuando los números
//    son el argumento central.
//  · band (un cliente): franja de superficie. En desktop entran todos y se
//    quedan quietos, porque moverlos solo los haría más difíciles de leer, y
//    leerlos es todo el punto. En mobile, si son más de tres, no entran: ahí
//    pasan en carrusel, que se puede además arrastrar.
//
// Un número marcado `placeholder` se dibuja atenuado y, en desarrollo, con un
// aviso. No es decoración: es lo que evita que un dato inventado llegue a
// producción porque nadie se acordó de cambiarlo.

import { CountUp } from '@/components/ui/CountUp'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { PLACEHOLDER_DIM, PlaceholderMark } from '@/components/ui/PlaceholderMark'
import { CONTAINER, Section, SectionHeader } from '@/components/ui/Section'
import type { StatsBlock } from '@/config/blocks/stats'
import { accentClass } from '@/config/theme.config'
import type { Lang, Stat } from '@/config/types'
import { ui } from '@/lib/i18n'

const ROLES = ['primary', 'secondary', 'tertiary'] as const

/** Columnas por cantidad, escritas enteras para que Tailwind las encuentre. */
const CARD_COLS: Record<number, string> = {
  1: 'sm:grid-cols-1 sm:max-w-sm sm:mx-auto',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
}
const BAND_COLS: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-3 lg:grid-cols-6',
}

/**
 * Un número con su etiqueta. El número va primero en el HTML, así un lector
 * de pantalla lo lee "+40 plantas industriales", en el orden natural.
 */
function Item({
  stat,
  i,
  lang,
  animate,
  placeholderLabel,
  size,
}: {
  stat: Stat
  i: number
  lang: Lang
  animate: boolean
  placeholderLabel: string
  size: 'lg' | 'md'
}) {
  return (
    <div className="flex min-w-0 flex-col">
      <p className={stat.placeholder ? PLACEHOLDER_DIM : ''}>
        <CountUp
          value={stat.value}
          lang={lang}
          animate={animate}
          className={`block font-display font-semibold tracking-tight ${
            size === 'lg' ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'
          } ${accentClass[ROLES[i % 3]].text}`}
        />
      </p>
      <p className={`min-w-0 ${size === 'lg' ? 'mt-3 text-sm font-medium text-body' : 'mt-1 text-[13px] leading-snug text-muted'}`}>
        {stat.label}
      </p>
      {stat.placeholder && <PlaceholderMark label={placeholderLabel} className="mt-2 self-center" />}
    </div>
  )
}

export function Stats({ block, lang }: { block: StatsBlock; lang: Lang }) {
  const t = ui(lang)
  const animate = block.animate ?? true
  const items = block.items
  const common = { lang, animate, placeholderLabel: t.placeholder }

  const header = block.heading && (
    <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="tertiary" />
  )
  const source = block.source && (
    <p className="mt-8 text-center font-mono text-[11px] text-faint">{block.source}</p>
  )

  if (block.variant === 'band') {
    const marquee = items.length > 3
    return (
      <section id={block.id ?? 'stats'} className="border-y border-line bg-surface py-12 md:py-16">
        <div className={CONTAINER}>
          {header}

          <MotionWrapper direction="up" className={marquee ? 'hidden md:block' : ''}>
            <div className={`grid gap-x-6 gap-y-10 text-center ${BAND_COLS[items.length] ?? 'grid-cols-3 lg:grid-cols-6'}`}>
              {items.map((stat, i) => (
                <div key={stat.label} className="flex min-w-0 justify-center">
                  <Item stat={stat} i={i} size="md" {...common} />
                </div>
              ))}
            </div>
          </MotionWrapper>

          {/* Mobile: carrusel. La lista va duplicada para que el loop no
              muestre un hueco; la copia es aria-hidden para que un lector de
              pantalla no lea los números dos veces. */}
          {marquee && (
            <div className="marquee overflow-x-auto md:hidden">
              <div className="marquee-track flex w-max items-start gap-10" style={{ ['--marquee-duration' as string]: '40s' }}>
                {[0, 1].map((copy) => (
                  <div key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0 items-start gap-10 text-center">
                    {items.map((stat, i) => (
                      <div key={stat.label} className="w-36 shrink-0">
                        <Item stat={stat} i={i} size="md" {...common} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {source}
        </div>
      </section>
    )
  }

  return (
    <Section id={block.id ?? 'stats'}>
      {header}
      <div className={`grid grid-cols-1 gap-5 ${CARD_COLS[items.length] ?? 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {items.map((stat, i) => (
          <MotionWrapper key={stat.label} direction="up" delay={i * 0.07} className="h-full min-w-0">
            <div className="gradient-card h-full rounded-card p-6">
              <Item stat={stat} i={i} size="lg" {...common} />
            </div>
          </MotionWrapper>
        ))}
      </div>
      {source}
    </Section>
  )
}
