// components/blocks/Differentials.tsx
// Por qué vos y no cualquier otro.
//
// Va inmediatamente después del problema, y ese orden importa: el visitante
// acaba de reconocer que tiene el problema, así que la pregunta que se está
// haciendo en ese momento es "bueno, ¿y por qué vos?". Contestarla acá, antes de
// explicar cómo funciona el servicio, es lo que lo mantiene leyendo.
//
// El filtro para escribir cada diferencial: si un competidor lo puede copiar en
// una semana, no es un diferencial, es una característica. Un diferencial real
// suele ser una decisión estructural del negocio, algo que cuesta copiar porque
// implica organizarse distinto.
//
// Cada tarjeta puede llevar un número, y las que lo llevan funcionan mejor: un
// dato concreto es verificable, una adjetivación no.
//
// 'carousel3d' (un cliente) es una hoja de cliente; la grilla es server component.

import { DifferentialCard } from '@/components/ui/DifferentialCard'
import { OrbitCarousel } from '@/components/ui/OrbitCarousel'
import { MotionWrapper } from '@/components/ui/MotionWrapper'
import { Section, SectionHeader } from '@/components/ui/Section'
import type { DifferentialsBlock } from '@/config/blocks/differentials'
import type { Lang } from '@/config/types'
import { ui } from '@/lib/i18n'

export function Differentials({ block, lang }: { block: DifferentialsBlock; lang: Lang }) {
  const t = ui(lang)

  return (
    <Section id={block.id ?? 'differentials'} aura="dots">
      <SectionHeader eyebrow={block.eyebrow} heading={block.heading} lede={block.lede} accent="secondary" />

      {block.variant === 'carousel3d' && block.items.length > 1 ? (
        <OrbitCarousel items={block.items} prevLabel={t.prev} nextLabel={t.next} />
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {block.items.map((item, i) => (
            <MotionWrapper key={item.title} delay={i * 0.08} className="h-full min-w-0">
              <DifferentialCard item={item} index={i} />
            </MotionWrapper>
          ))}
        </div>
      )}
    </Section>
  )
}
